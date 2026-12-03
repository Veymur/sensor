<p align="center">
  <img src="apps/sensor/assets/icon.png" width="136" height="136" alt="Veymur Sensor app icon">
</p>

<h1 align="center">Veymur Sensor</h1>

<p align="center">Track your heart rate and take your workout history with you.</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License: Apache-2.0"></a>
  <a href="#download"><img src="https://img.shields.io/badge/platforms-Android-3DDC84" alt="Platforms: Android"></a>
  <a href="https://github.com/Veymur/sensor/releases/latest"><img src="https://img.shields.io/github/v/release/Veymur/sensor?label=release&amp;sort=date" alt="Latest release version"></a>
</p>

<p align="center">
  <a href="https://github.com/Veymur/sensor/releases/latest/download/veymur-sensor.apk"><img src="https://img.shields.io/badge/Download%20latest%20version-0B6A63?style=for-the-badge&logo=android&logoColor=white" alt="Download the latest Veymur Sensor APK" height="36"></a>
</p>

## Overview

Veymur Sensor is an Android workout recorder for people who train with a Polar Verity Sense. See your pulse live over Bluetooth, optionally record a GPS route with your phone, and review completed workouts in History. Recordings stay on your phone, and you can export your pulse readings or route when you need them elsewhere.

## Screenshots

<p align="center">
  <a href="public/screenshots/S01-first-open-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S01-first-open-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S01-first-open-light.png">
      <img alt="S01 · Welcome screen" src="public/screenshots/S01-first-open-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/S02-connect-sensor-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S02-connect-sensor-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S02-connect-sensor-light.png">
      <img alt="S02 · Connect a heart-rate sensor" src="public/screenshots/S02-connect-sensor-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/S03-ready-to-record-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S03-ready-to-record-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S03-ready-to-record-light.png">
      <img alt="S03 · Ready to record a workout" src="public/screenshots/S03-ready-to-record-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/S04-active-session-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S04-active-session-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S04-active-session-light.png">
      <img alt="S04 · Live workout recording" src="public/screenshots/S04-active-session-light.png" width="180">
    </picture>
  </a>
</p>

<p align="center">
  <a href="public/screenshots/S05-session-summary-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S05-session-summary-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S05-session-summary-light.png">
      <img alt="S05 · Workout summary" src="public/screenshots/S05-session-summary-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/S06-choose-what-to-sync-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/S06-choose-what-to-sync-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/S06-choose-what-to-sync-light.png">
      <img alt="S06 · Choose what to sync" src="public/screenshots/S06-choose-what-to-sync-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/H01-history-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/H01-history-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/H01-history-light.png">
      <img alt="H01 · Workout history" src="public/screenshots/H01-history-light.png" width="180">
    </picture>
  </a>
  <a href="public/screenshots/P01-profile-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/screenshots/P01-profile-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/screenshots/P01-profile-light.png">
      <img alt="P01 · Profile and settings" src="public/screenshots/P01-profile-light.png" width="180">
    </picture>
  </a>
</p>

## Download

The button always downloads the APK from the [latest release](https://github.com/Veymur/sensor/releases/latest). Earlier versions are in [GitHub Releases](https://github.com/Veymur/sensor/releases). You can also [build the standalone APK from source](#build-from-source).

Veymur Sensor requires **Android 13 or later** on **arm64-v8a** or **x86_64**. Open the APK on your phone to install it. The standalone build runs without Metro.

## Features

- **Live heart rate.** Pair with a Polar Verity Sense over Bluetooth and follow your pulse during a workout.
- **Workout controls.** Start, pause, resume, and finish a recording.
- **Optional GPS.** Enable Route and grant precise location access to record your path and see distance during the workout.
- **Heart-rate ranges.** Set a target range, enable alerts, and review how much time you spent in each range.
- **Workout history.** Open saved sessions to revisit your heart-rate chart and session summary.
- **Export your data.** Share pulse readings as CSV or a recorded route as GPX.

## Security and privacy

Workouts are stored on the phone in a SQLCipher database with key protection backed by Android Keystore. Route recording is optional. CSV and GPX exports are unencrypted, and GPX files contain precise coordinates.

The current APK build uses debug signing. If Android rejects an update because the signing keys differ, export the workouts you want to keep before uninstalling the old version.

## Build from source

The app uses **Expo, React Native, and TypeScript** for the interface. Its **Kotlin** recorder handles Bluetooth through the Polar BLE SDK and stores sessions with SQLCipher.

Use **Node 22.22.2**, **npm 10.9.7**, **JDK 21**, and **Python 3** for APK verification. Install Android SDK Platform 36, Build Tools 36.0.0, platform-tools, NDK 27.1.12297006, and CMake 3.22.1. Set `JAVA_HOME` and `ANDROID_HOME` before running these commands from the repository root.

```bash
cd apps/sensor
npm ci
npm run prebuild:android
npm run build:android:offline
npm run verify:android:offline
```

The APK is written to `apps/sensor/android/app/build/outputs/apk/release/app-release.apk`.

See the [app development guide](apps/sensor/README.md) and [compatibility notes](docs/compatibility.md).

The original Kotlin recording prototype and the Expo-to-Kotlin integration probe are preserved in the [archive/sensor-prototypes branch](https://github.com/Veymur/sensor/tree/archive/sensor-prototypes).

Maintainers build and sign release APKs locally. The release key never leaves the maintainer's machine. `npm run release:apk -- 0.1.0` sets the version, builds and verifies the APK, and checks its signature. It writes `apps/sensor/artifacts/release/veymur-sensor.apk`, which is then attached by hand to the `v0.1.0` GitHub release.

## Contributing

Report bugs or suggest improvements in [GitHub Issues](https://github.com/Veymur/sensor/issues). For recording or connection bugs, include your phone model, Android version, and sensor model. Submit changes through [GitHub Pull Requests](https://github.com/Veymur/sensor/pulls).

## License

Veymur Sensor is licensed under the [Apache License 2.0](LICENSE). Copyright 2026 Veymur, see [NOTICE](NOTICE).

The license covers the source code. It does not grant permission to use the Veymur name, logo, or app icon, except to describe where the code came from.

Third-party components keep their own licenses: the bundled fonts (see their [license notices](apps/sensor/assets/fonts/README.md)), the Polar BLE SDK, and SQLCipher.
