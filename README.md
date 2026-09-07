# Recovery-Navigator

## Target Domain
Healthcare — Post-Surgery Recovery Tracking

## Problem Statement
Patients who are discharged after surgery are expected to monitor their own recovery — pain levels, mood, symptoms and medication, but have no structured way to track this day-to-day. This makes it difficult to notice concerning trends early and leaves patients relying on vague memory when their follow-up appointment arrives.

Recovery Navigator gives patients a simple way to log their daily recovery and revisit their progress over time, so they can arrive at follow-up appointments with concrete information instead of guesswork.

## How the App Solves the Problem
- **Home Screen** — Displays a scrollable timeline of recovery entries as cards, each showing the date, pain level (colour-coded for quick scanning), and mood. This gives the patient an at a glance a view of how their recovery is trending.
- **Detail Screen** — Tapping any entry opens a full view showing pain level, mood, medication status, and notes for that day, giving deeper context when needed.
- **Settings Screen** — Lets the patient record their name, surgery type, and surgery date. The app automatically calculates and displays how many days into recovery the patient currently is.

## Tech Stack
- React Native (Expo)
- React Navigation (Native Stack)
- Local component state (`useState`)

## Setup Instructions
1. Clone the repository:
```
   git clone https://github.com/Shonneli/Recovery-Navigator.git
   cd Recovery-Navigator
```
2. Install dependencies:
```
   npm install
```
3. Start the development server:
```
   npx expo start
```
4. Scan the QR code with the **Expo Go** app on your Android device, or press `w` to run in a web browser.

## Screenshots

### Home Screen
![Home Screen](screenshots/HomeScreen1.jpeg)
![Home Screen (scrolled)](screenshots/HomeScreen2.jpeg)

### Detail Screen
![Detail Screen](screenshots/DetailsScreen.jpeg)

### Settings Screen
![Settings Screen](screenshots/SettingsScreen.jpeg)

## Project Structure
```
RecoveryNavigator
│
├── App.js
├── data
│   └── recoveryData.js
├── screens
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   └── SettingsScreen.js
├── theme
│   └── colors.js
└── utils
    ├── formatDate.js
    └── moodEmoji.js
```
