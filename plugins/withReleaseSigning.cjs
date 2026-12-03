const { withAppBuildGradle } = require("expo/config-plugins");

const storeFileVariable = "VEYMUR_RELEASE_STORE_FILE";
const signingConfigsOpening = "    signingConfigs {";
const releaseSigningConfig = `${signingConfigsOpening}
        release {
            def releaseStoreFile = System.getenv("${storeFileVariable}")
            if (releaseStoreFile) {
                def releaseStorePassword = System.getenv("VEYMUR_RELEASE_STORE_PASSWORD")
                storeFile file(releaseStoreFile)
                storePassword releaseStorePassword
                keyAlias System.getenv("VEYMUR_RELEASE_KEY_ALIAS") ?: "veymur-sensor"
                keyPassword System.getenv("VEYMUR_RELEASE_KEY_PASSWORD") ?: releaseStorePassword
            }
        }`;
const releaseBuildTypeSigning =
  /(\n\s*release\s*\{[^}]*?)signingConfig signingConfigs\.debug/;
const releaseSigningSelection = `signingConfig System.getenv("${storeFileVariable}") ? signingConfigs.release : signingConfigs.debug`;

function applyReleaseSigning(contents) {
  if (contents.includes(storeFileVariable)) return contents;
  if (!contents.includes(signingConfigsOpening)) {
    throw new Error(
      "Release signing: signingConfigs block not found in app/build.gradle.",
    );
  }
  if (!releaseBuildTypeSigning.test(contents)) {
    throw new Error(
      "Release signing: release buildType signingConfig not found in app/build.gradle.",
    );
  }
  return contents
    .replace(releaseBuildTypeSigning, `$1${releaseSigningSelection}`)
    .replace(signingConfigsOpening, releaseSigningConfig);
}

module.exports = (config) =>
  withAppBuildGradle(config, (config) => {
    config.modResults.contents = applyReleaseSigning(
      config.modResults.contents,
    );
    return config;
  });
module.exports.applyReleaseSigning = applyReleaseSigning;
