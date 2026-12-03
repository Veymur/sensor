#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output_dir="$repo_dir/artifacts/release"
output_apk="$output_dir/veymur-sensor.apk"
built_apk="$repo_dir/android/app/build/outputs/apk/release/app-release.apk"

fail() {
  echo "release:apk: $*" >&2
  exit 1
}

normalize_fingerprint() {
  tr -d ':[:space:]' | tr '[:upper:]' '[:lower:]'
}

version="${1:-}"
if [[ ! "$version" =~ ^([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
  fail "usage: npm run release:apk -- <major.minor.patch>, for example 0.1.0"
fi
major=$((10#${BASH_REMATCH[1]}))
minor=$((10#${BASH_REMATCH[2]}))
patch=$((10#${BASH_REMATCH[3]}))
if ((minor > 99 || patch > 99)); then
  fail "minor and patch must be 0-99 so versionCode keeps increasing"
fi
version_code=$((major * 10000 + minor * 100 + patch))
if ((version_code < 1)); then
  fail "0.0.0 is not a valid release version"
fi

if [[ -z "${ANDROID_HOME:-}" && -f "$repo_dir/scripts/android-env.sh" ]]; then
  source "$repo_dir/scripts/android-env.sh"
fi
[[ -n "${ANDROID_HOME:-}" ]] || fail "set ANDROID_HOME and JAVA_HOME first"

export VEYMUR_RELEASE_STORE_FILE="${VEYMUR_RELEASE_STORE_FILE:-$HOME/.android-keys/veymur-sensor-release.jks}"
export VEYMUR_RELEASE_KEY_ALIAS="${VEYMUR_RELEASE_KEY_ALIAS:-veymur-sensor}"
[[ -f "$VEYMUR_RELEASE_STORE_FILE" ]] || fail "release keystore not found at $VEYMUR_RELEASE_STORE_FILE"

if [[ -z "${VEYMUR_RELEASE_STORE_PASSWORD:-}" ]]; then
  read -rsp "Keystore password: " VEYMUR_RELEASE_STORE_PASSWORD
  echo
fi
export VEYMUR_RELEASE_STORE_PASSWORD

expected_fingerprint="$(
  keytool -list -v \
    -keystore "$VEYMUR_RELEASE_STORE_FILE" \
    -alias "$VEYMUR_RELEASE_KEY_ALIAS" \
    -storepass:env VEYMUR_RELEASE_STORE_PASSWORD 2>/dev/null |
    sed -n 's/^[[:space:]]*SHA256:[[:space:]]*//p' | normalize_fingerprint
)" || true
[[ -n "$expected_fingerprint" ]] || fail "cannot open the keystore: wrong password or alias"

if [[ -n "$(git -C "$repo_dir" status --porcelain)" ]]; then
  echo "release:apk: warning: the working tree has uncommitted changes, the APK will include them" >&2
fi

export VEYMUR_VERSION_NAME="$major.$minor.$patch"
export VEYMUR_VERSION_CODE="$version_code"
echo "Building Veymur Sensor $VEYMUR_VERSION_NAME (versionCode $VEYMUR_VERSION_CODE)"

cd "$repo_dir"
rm -f "$built_apk"
npm run prebuild:android
npm run build:android:offline
inspection="$(npm run --silent verify:android:offline)"
echo "$inspection"

signed_fingerprint="$(
  python3 -c 'import json, sys; print(json.load(sys.stdin)["signerCertificateSha256"])' <<<"$inspection" |
    normalize_fingerprint
)"
if [[ "$signed_fingerprint" != "$expected_fingerprint" ]]; then
  fail "APK is signed with $signed_fingerprint, expected the release key $expected_fingerprint"
fi

mkdir -p "$output_dir"
cp "$built_apk" "$output_apk"

echo
echo "Signed with the release key: $signed_fingerprint"
echo "Ready to upload: $output_apk"
echo "SHA-256: $(sha256sum "$output_apk" | cut -d' ' -f1)"
echo "Tag for this release: v$VEYMUR_VERSION_NAME"
