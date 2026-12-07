# Contributing

Contributions are always welcome, no matter how large or small!

We want this community to be friendly and respectful to each other. Please follow it in all your interactions with the project. Before contributing, please read the [code of conduct](./CODE_OF_CONDUCT.md).

## Development workflow

This project is a monorepo managed using [Yarn workspaces](https://yarnpkg.com/features/workspaces). It contains the following packages:

- The library package in the root directory.
- An example app in the `example/` directory.

The SDK accepts React Native 0.86.0 and later as a peer dependency. Development and the example app use the exact stable version recorded in `package.json` and `yarn.lock`; currently this is React Native 0.86.2. Renovate proposes newer stable versions as reviewable pull requests and excludes prereleases.

Install Node.js 22.13.0 or newer in the Node 22 LTS line, JDK 17, Android SDK Platform 36, Build Tools 36.0.0, NDK 28.2.13676358, and CMake 3.22.1. On macOS, configure the environment before installing dependencies:

```sh
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
nvm use
corepack enable
```

To get started with the project, run `yarn install --immutable` in the root directory to install the locked dependencies for each package and the iOS pods:

```sh
yarn install --immutable
```

> Since the project relies on Yarn workspaces, you cannot use [`npm`](https://github.com/npm/cli) for development.

For the iOS example, run `bash scripts/prepare-core-ios.sh` before installing pods. The local path pod does not run CocoaPods' `prepare_command`. The script downloads Core 0.1.1 and verifies its checksum. It refuses to overwrite a different existing framework.

The [example app](/example/) demonstrates usage of the library. You need to run it to test any changes you make.

It is configured to use the local version of the library, so any changes you make to the library's source code will be reflected in the example app. Changes to the library's JavaScript code will be reflected in the example app without a rebuild, but native code changes will require a rebuild of the example app.

If you want to use Android Studio or XCode to edit the native code, you can open the `example/android` or `example/ios` directories respectively in those editors. To edit the Objective-C or Swift files, open `example/ios/NiCardManagementExample.xcworkspace` in XCode and find the source files at `Pods > Development Pods > react-native-ni-card-management`.

To edit the Java or Kotlin files, open `example/android` in Android studio and find the source files at `react-native-ni-card-management` under `Android`.

You can use various commands from the root directory to work with the project.

To start the packager:

```sh
yarn example start
```

To run the example app on Android:

```sh
yarn example android --active-arch-only
```

To run the example app on iOS:

```sh
yarn example ios
```

Run Metro and the platform command in separate terminals. For a physical Android device, enable USB debugging and confirm that `adb devices` lists it. The app uses reverse port forwarding to reach Metro on port 8081.

Make sure your code passes TypeScript and ESLint. Run the following to verify:

```sh
yarn typecheck
yarn lint
```

To fix formatting errors, run the following:

```sh
yarn lint --fix
```

Remember to add tests for your change if possible. Run the unit tests by:

```sh
yarn test
```

### Commit message convention

We follow the [conventional commits specification](https://www.conventionalcommits.org/en) for our commit messages:

- `fix`: bug fixes, e.g. fix crash due to deprecated method.
- `feat`: new features, e.g. add new method to the module.
- `refactor`: code refactor, e.g. migrate from class components to hooks.
- `docs`: changes into documentation, e.g. add usage example for the module..
- `test`: adding or updating tests, e.g. add integration tests using detox.
- `chore`: tooling changes, e.g. change CI config.

Our pre-commit hooks verify that your commit message matches this format when committing.

### Linting and tests

[ESLint](https://eslint.org/), [Prettier](https://prettier.io/), [TypeScript](https://www.typescriptlang.org/)

We use [TypeScript](https://www.typescriptlang.org/) for type checking, [ESLint](https://eslint.org/) with [Prettier](https://prettier.io/) for linting and formatting the code, and [Jest](https://jestjs.io/) for testing.

Our pre-commit hooks verify that the linter and tests pass when committing.

### Publishing to npm

Prepare and validate the version on a release branch, including a clean iOS example build and an npm package dry run. The npm `prepack` step downloads and verifies the Core XCFramework so it is included in the published package. Review and merge the release branch before creating a tag or publishing.

Verify the Git and registry identities before publishing from the validated commit. Do not run `yarn release` from an unreviewed branch: it can commit, tag, push, and publish.

### Scripts

The `package.json` file contains various scripts for common tasks:

- `yarn`: setup project by installing dependencies and pods - run with `POD_INSTALL=0` to skip installing pods.
- `yarn typecheck`: type-check files with TypeScript.
- `yarn lint`: lint files with ESLint.
- `yarn test`: run unit tests with Jest.
- `yarn example start`: start the Metro server for the example app.
- `yarn example android`: run the example app on Android.
- `yarn example ios`: run the example app on iOS.

### Sending a pull request

> **Working on your first pull request?** You can learn how from this _free_ series: [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github).

When you're sending a pull request:

- Prefer small pull requests focused on one change.
- Verify that linters and tests are passing.
- Review the documentation to make sure it looks good.
- Follow the pull request template when opening a pull request.
- For pull requests that change the API or implementation, discuss with maintainers first by opening an issue.
