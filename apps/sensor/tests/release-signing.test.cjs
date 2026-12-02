const { test } = require("node:test");
const assert = require("node:assert/strict");
const { applyReleaseSigning } = require("../plugins/withReleaseSigning.cjs");

const expoTemplate = `android {
    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
            minifyEnabled enableMinifyInReleaseBuilds
        }
    }
}
`;

function buildType(contents, name) {
  const buildTypes = contents.slice(contents.indexOf("buildTypes {"));
  const start = buildTypes.indexOf(`${name} {`);
  return buildTypes.slice(start, buildTypes.indexOf("}", start));
}

test("release build type signs with the release key when the keystore variable is set", () => {
  const result = applyReleaseSigning(expoTemplate);
  assert.match(
    buildType(result, "release"),
    /signingConfig System\.getenv\("VEYMUR_RELEASE_STORE_FILE"\) \? signingConfigs\.release : signingConfigs\.debug/,
  );
});

test("debug build type keeps the debug key", () => {
  const result = applyReleaseSigning(expoTemplate);
  assert.match(
    buildType(result, "debug"),
    /signingConfig signingConfigs\.debug\s*$/,
  );
});

test("release signing config reads every secret from the environment", () => {
  const result = applyReleaseSigning(expoTemplate);
  for (const variable of [
    "VEYMUR_RELEASE_STORE_FILE",
    "VEYMUR_RELEASE_STORE_PASSWORD",
    "VEYMUR_RELEASE_KEY_ALIAS",
    "VEYMUR_RELEASE_KEY_PASSWORD",
  ]) {
    assert.ok(result.includes(`System.getenv("${variable}")`), variable);
  }
  assert.doesNotMatch(
    result.slice(0, result.indexOf("debug {")),
    /storePassword '/,
  );
});

test("applying the plugin twice changes nothing", () => {
  const once = applyReleaseSigning(expoTemplate);
  assert.equal(applyReleaseSigning(once), once);
});

test("an unexpected template fails loudly instead of shipping a debug-signed release", () => {
  assert.throws(
    () => applyReleaseSigning("android {}\n"),
    /signingConfigs block not found/,
  );
  assert.throws(
    () =>
      applyReleaseSigning(
        expoTemplate.replace(
          /release \{\n\s*signingConfig signingConfigs\.debug/,
          "release {",
        ),
      ),
    /release buildType signingConfig not found/,
  );
});
