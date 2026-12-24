# React Native Card Management SDK (unreleased)

## Behaviour change

- **View PIN `timer`: `0` no longer shows the PIN indefinitely.** When `timer` is omitted, `0` or negative, the PIN is now shown for 30 seconds, and any value is capped at 60 seconds. Apps that relied on `timer: 0` to keep the PIN on screen must pass an explicit duration.

## Fixes and improvements

- When the View PIN display time ends, the PIN is removed from memory and only a masked placeholder stays on screen.
- `useViewPin` now also returns `clearResult`, so apps that render the PIN themselves can drop it once it is no longer shown.
- The example app no longer logs SDK callback results or shows them in alerts.

---

# React Native Card Management SDK v2.3.3

## Fixes and improvements

- Ship `PrivacyInfo.xcprivacy` through the CocoaPods resource bundle.
- Pin Android and iOS Core to `0.2.3`, which includes the required iOS bundle version and privacy metadata.
- Align the wrapper default Android minSdk with Core (`23`).
- Fix Release archive compiler flags in the iOS example so Folly definitions are separate flags.
- Document the App Store upload workaround for Core binaries missing `CFBundleShortVersionString`.

---

# React Native Card Management SDK v2.3.2

## Fixes and improvements

- Pin Android and iOS Core to `0.2.2`, preserving Gson `@SerializedName` metadata in minified Android release AARs.
- Restore Android request/response wire field names and prevent backend `error_code=1000` / `validation failed` responses caused by Core DTO field obfuscation.
- React Native Android releases `2.2.0` through `2.3.1` depend on affected Core `0.1.1`–`0.2.1`; migrate directly to `2.3.2`. Older RN lines do not receive backports.

---

# React Native Card Management SDK v2.3.1

## Fixes and improvements

- Pin Android Core to `ae.network:ni-card-management-sdk-core:0.2.1` and use the matching checksum-verified iOS Core `0.2.1` XCFramework.
- Preserve the React Native public API while updating certificate common-name (CN) compatibility in Core.
- Retain the React Native 0.86.2, Node.js 22.13+, and existing 2.3.x development-tooling constraints.

---

# React Native Card Management SDK v2.3.0

## Fixes and improvements

- Expose `uniqueReferenceCode` on normalized native errors when the backend returns the response correlation header.
- Upgrade Android and iOS native Core to `0.2.0` and bundle the checksum-verified Core XCFramework for CocoaPods consumers.
- Validate the wrapper and both native example applications against the published Core binaries.

---

# React Native Card Management SDK v2.2.1

## Fixes and improvements

- Bundle the checksum-verified Core 0.1.1 XCFramework when preparing the npm package, so CocoaPods path installations do not depend on a locally cached framework.
- Exclude vendored Core headers from the wrapper's CocoaPods source files.
- Validate the iOS example in CI with Xcode 27 on the arm64 simulator; x86_64 simulator builds are not currently verified by CI.

---

# React Native Card Management SDK v2.2.0

## Native dependency updates

- The iOS wrapper now consumes `NICardManagementSDKCore` 0.1.1 as an XCFramework and no longer depends on the legacy `NICardManagementSDK` CocoaPod.

---

# React Native Card Management SDK v2.1.0

## Fixes and improvements

- Fixed `No provider succeeded to generate a self-signed certificate` failures in minified or obfuscated Android applications. The Android native SDK is updated to `2.3.0`, which ships the BouncyCastle and SDK keep rules required for in-memory certificate generation through `consumerProguardFiles`; they are applied automatically by R8, ProGuard and DexGuard with no integration steps.
- The native SDK now reports the underlying cause when self-signed certificate generation fails, instead of a generic message.
- Android bridge errors now report the exception cause chain when one is present, making shrinker-related failures diagnosable from JavaScript.
- The example application now builds release variants with `minifyEnabled` and R8 full mode enabled, acting as a regression guard for the keep rules shipped by the native SDK. Added the `build:android:release` script.
- Documented ProGuard, R8 and DexGuard requirements, including the DexGuard-only encryption and reflection-obfuscation exclusions, in `README.md`.

## Requirements

- Android native SDK `2.3.0` or later for automatic shrinker keep rules

---

# React Native Card Management SDK v2.0.1

Version 2.0.1 is a patch release that improves React Native 0.86 iOS compatibility, clipboard privacy, and operation feedback. It does not introduce breaking API changes.

## Fixes and improvements

- Fixed the example iOS application startup for React Native 0.86 by configuring `RCTAppDependencyProvider` and using the current `bundleURL` delegate method.
- Changed card number and cardholder name copy actions to write directly to the clipboard, preventing unnecessary iOS pasteboard read-permission prompts.
- Added reusable, themed, and localized success/error feedback for Card Details and View PIN operations.
- Removed sensitive View PIN result logging from the JavaScript console.
- Updated the example Set PIN, Change PIN, and Verify PIN flows to return to the previous screen before presenting success or error feedback.
- Deferred post-navigation PIN feedback until React Native interactions complete, preventing feedback from being lost when the operation screen unmounts.

## Requirements

- React Native `>=0.86.0`
- React `>=19.2.7`
- iOS `15.1` or later
- `@react-native-clipboard/clipboard` `>=1.16.3`
- `react-native-linear-gradient` `>=2.8.3`

## Validation

- TypeScript type checking
- Jest tests
- ESLint
- iOS simulator application build and launch

---

# React Native Card Management SDK v2.0.0

Version 2.0.0 updates the SDK and example application for React Native 0.86, React 19, and the current Network International native card-management SDKs. It also aligns Android and iOS bridge behavior, removes obsolete dependencies and generated files, and adds reproducible CI and dependency-update automation.

## Breaking changes and requirements

- React Native `>=0.86.0` is now required. The SDK and example application are tested with React Native `0.86.2`.
- React `>=19.2.7` is now required.
- iOS `15.1` or later is now required by the React Native 0.86 dependency stack.
- Node.js `>=22.13.0` is required to build and maintain the repository. This is a development-tooling requirement and does not affect an installed mobile application's runtime.
- The example application uses React Native's New Architecture startup path and requires the generated `ReactNativeApplicationEntryPoint` and `ReactHost` integration.
- `react-native-paper` has been removed. Applications that used it only because it was previously listed by this SDK no longer need to install it.
- Public input types have been clarified: `NIBaseInputInterface` represents the native/base payload, while `NiInputInterface` and `NIInputWithDisplayAttributes` represent UI inputs with display attributes.

## Native SDK updates

- Android `NICardManagementSDK` is pinned to `2.2.2`.
- iOS `NICardManagementSDK` is pinned to `2.1.7`.
- The Android integration now handles the native SDK's `android:allowBackup` manifest merge requirement.
- JitPack repository metadata resolution has been hardened for Android native dependency lookup.

## Bridge and API behavior

- Native errors are normalized before SDK callbacks are invoked, providing a consistent JavaScript error shape for Android string errors and iOS object errors.
- iOS now accepts `connectionProperties.extraHeaders` as a JSON string, matching Android behavior.
- iOS retains `connectionProperties.extraNetworkHeaders` dictionary support for backward compatibility.
- iOS bridge error payload creation is centralized so all card-management operations return consistent error fields.
- Change PIN, set PIN, and verify PIN hook commands now have stable callback identities, avoiding unnecessary effect reruns in React consumers.

## React Native 0.86 compatibility

- Android application startup delegates to React Native's generated application entry point.
- The example Android application exposes the required `ReactHost` for New Architecture rendering.
- The obsolete, release-only `ReactNativeFlipper.java` no-op scaffold has been removed. It did not initialize Flipper or import Flipper libraries, and no Flipper dependency remains in the JavaScript, Android, or iOS dependency graphs. Flipper was a desktop debugging platform for inspecting network traffic, logs, React components, layouts, and databases; React Native no longer includes this integration in current templates and React Native DevTools is the supported replacement. This does not change application runtime behavior.
- Jetifier has been disabled. Jetifier rewrites dependencies that still reference the legacy Android Support Library (`android.support.*`) to AndroidX (`androidx.*`), but the SDK's current dependency graph is already AndroidX-native. Removing it avoids unnecessary dependency transformation during Android builds.
- Jetifier should only be restored if a future dependency still ships legacy `android.support.*` references and fails to build without rewriting.
- iOS pods and Hermes dependencies have been refreshed for React Native `0.86.2`.
- React 19 effect handling in the example application now uses `useEffectEvent` where callbacks need current values without retriggering effects.
- A temporary JSX compatibility declaration is retained for React 19 and TypeScript migration compatibility.

## Repository and example improvements

- Generated Android, Gradle, CMake, CocoaPods, Xcode, library, and coverage outputs are excluded from source control.
- Duplicate iOS application icon metadata has been removed.
- Example configuration state is centralized in `useSampleConfig`, leaving card-detail UI components presentational.
- Example toggle controls use typed, accessible React Native primitives, and remaining `any` props have been removed from example source.
- The supported toolchain and setup workflow are documented in `README.md` and `CONTRIBUTING.md`.
- CI now validates type checking, linting, tests, Android builds, iOS builds, and generated-file hygiene.
- Renovate is configured to propose grouped stable React Native ecosystem updates without adding an upper bound to the public React Native peer range.

## Upgrade guidance

1. Upgrade the host application to React Native `0.86.x` and React `19.2.7` or newer compatible versions.
2. Install the SDK peer dependencies:

   ```sh
   yarn add @react-native-clipboard/clipboard react-native-linear-gradient
   ```

3. On iOS, update pods after changing the SDK version:

   ```sh
   cd ios
   bundle exec pod install --repo-update
   ```

4. On Android, ensure the host application uses JDK 17, Android SDK 36, Build Tools 36.0.0, NDK 28.2.13676358, and CMake 3.22.1.
5. If the host application consumes custom network headers, continue passing `connectionProperties.extraHeaders` as a JSON string. The legacy iOS-only `extraNetworkHeaders` dictionary remains supported but should not be used for new integrations.

## Validation

The release candidate has been validated with:

- TypeScript type checking
- Jest tests
- ESLint with no errors
- Android debug application build
- iOS simulator application build
- SDK CommonJS, ES module, and TypeScript declaration builds
- Immutable Yarn installation
- npm package dry run
- CI and Renovate configuration parsing
- Generated-output tracking audit

Known non-blocking output is limited to existing React Native inline-style lint warnings and upstream Yarn peer-dependency warnings from React Native tooling presets.