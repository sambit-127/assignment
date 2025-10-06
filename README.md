

This is a React Native app built using Expo for an assignment. The app consists of two screens:

Initial Screen: Features a WebView that renders a specified website. A notification appears on this screen; clicking it navigates to the second screen.
Second Screen: A video player screen where a video plays automatically. Includes a custom mute/unmute button. Seeking and skipping functionalities are handled using Expo Video's built-in features.

I followed the official Expo documentation to ensure the code is up-to-date and compatible with the latest versions.
Challenges Faced
During development, I encountered dependency mismatches between the node_modules folder and package.json, leading to build errors.
Solution:

Deleted the node_modules directory and package-lock.json (preserving package.json to keep the dependency list intact).
Ran npm install to reinstall dependencies fresh.
This resolved the issues, allowing smooth development.

Building the App

For local testing, I used development builds via EAS: eas build --profile development.
Once verified, I generated a preview build: eas build --profile preview --platform android to create a shareable APK.

The APK is available for download and testing (shared separately).
Getting Started
To run the code yourself:
Prerequisites

Node.js and npm installed.
Expo CLI: Install globally with npm install -g expo-cli.
EAS CLI: Install with npm install -g eas-cli (for building).

Installation

Clone or download the repository.
Navigate to the project directory.
Install dependencies:
textnpm install


Running the App

Start the Expo development server:
npx expo start

Options to open the app:

Android emulator (via Android Studio).
iOS simulator (via Xcode on macOS).
Expo Go app on a physical device (scan the QR code from the terminal).



Building and Installing APK

Log in to EAS: eas login.
Build for preview (Android):

eas build --profile preview --platform android

Once the build completes, download the APK from the Expo dashboard.

To install the shared APK:

Transfer the APK to your Android device.
Enable "Install unknown apps" in settings (if prompted).
Open and install the APK file.
Launch the app.

Resources:

Expo Documentation
Expo Tutorial

If you have any questions, feel free to reach out!2.4s