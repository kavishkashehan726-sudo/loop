# Loop

A waste management and recycling mobile app for Sri Lankan households.

## About the app

Many households miss waste collection days, mix recyclables with general waste, and do not know where to take recyclable materials. Loop brings these tasks together in one place, so residents can see their next pickup, sort waste correctly and find recycling centres.

## Design approach

Waste collection matters to everyone in a home, so Loop needs to work for several generations, from young people to grandparents. A complicated interface would make the app harder to use, so the design is kept simple and clean on purpose:

- **Clear layout:** the most important information, the next pickup, is at the top of the Home screen.
- **Few choices at a time:** four quick actions cover the main tasks.
- **Icons with words:** the main actions use an icon and a label together, so users do not have to guess.
- **Colour-coded waste types:** for example, green for organic and orange for plastic.
- **Consistent parts:** the same buttons and input boxes are used on every form.
- **Helpful messages:** the forms explain what is missing.

The interface was first drawn as wireframes in Balsamiq, then designed in Figma, and finally built in React Native.

## Screens

| Screen | Description |
|---|---|
| Welcome | Image slider that introduces the app |
| Login | Login form with validation |
| Signup | Registration form with validation and a council dropdown |
| Home | Next pickup, quick actions, eco points and navigation bar |

## Built with

- React Native
- Expo (SDK 58)
- TypeScript
- React Navigation (native stack)
- Feather icons

## Project structure

```text
loop/
├── App.tsx                    # Navigation and loading screen
├── app.json                   # App settings
├── assets/                    # Logo and images
└── src/
    ├── types.ts               # List of screens for navigation
    ├── components/            # Reusable parts
    │   ├── AppButton.tsx
    │   ├── AppInput.tsx
    │   ├── AppSelect.tsx
    │   ├── BackButton.tsx
    │   ├── BottomBar.tsx
    │   └── LoadingScreen.tsx
    └── screens/
        ├── WelcomeScreen.tsx
        ├── LoginScreen.tsx
        ├── SignupScreen.tsx
        └── HomeScreen.tsx
```

## How to run

You need Node.js (LTS), and Expo Go on an Android phone or emulator. If you are using emulator, I recommend the LD player as the light weight one and also for linux users waydroid is emulator is recommended. You can use 
```bash 
scrcpy : https://scrcpy.org/download/
``` 
for mirror your own phone that works for both linux and windows.

```bash
git clone https://github.com/kavishkashehan726-sudo/loop.git
cd loop
npm install
npx expo start
```

Then scan the QR code, or enter the address shown in the terminal, in Expo Go.

## Current status

This version shows the user interface with sample data. Login does not check a real account, and features that are not built yet show a message instead.

## About this project

I built this project as a first-year undergraduate (Level 3) in the Bachelor of Software Engineering Honours degree at The Open University of Sri Lanka. It is my work for Design Classes 03 and 04 of EEI3269 – Introduction to Mobile Application Design, based on Scenario 2: Waste Management and Recycling.
