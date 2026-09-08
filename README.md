# Recovery-Navigator

## Target Domain
Healthcare — Post-Surgery Recovery Tracking

## Problem Statement
Patients who are discharged after surgery are expected to monitor their own recovery — pain levels, mood, symptoms and medication, but have no structured way to track this day-to-day. This makes it difficult to notice concerning trends early and leaves patients relying on vague memory when their follow-up appointment arrives.
Recovery Navigator gives patients a simple way to log their daily recovery and revisit their progress over time, so they can arrive at follow-up appointments with concrete information instead of guesswork.

## How the App Solves the Problem

- **Home Screen** — Displays a scrollable timeline of recovery entries fetched live from a REST API (MockAPI), each shown as a card with the date, colour-coded pain level, and mood. Handles loading, error, and empty states so the user always sees appropriate feedback.
  
- **Add Entry Screen** — Lets the patient log a new recovery entry (date, pain level, mood via selectable chips, medication taken, and notes), saved directly to the API.
  
- **Detail Screen** — Tapping any entry opens a full view showing pain level, mood, medication status, and notes for that day. From here, the patient can edit or delete the entry.
  
- **Edit Entry Screen** — Pre-filled with the selected entry's data, allowing the patient to update any field and save changes back to the API.
  
- **Settings Screen** — Lets the patient record their name, surgery type, and surgery date, automatically calculating and displaying how many days into recovery they currently are. This profile now persists across app restarts using local device storage.
  
## Tech Stack
- React Native (Expo)
- React Navigation (Native Stack)
- React component state (`useState`, `useFocusEffect`)
- Axios for REST API integration
- MockAPI (backend data source)
- AsyncStorage (local persistence)
  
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
│   ├── moods.js
│   └── recoveryData.js
├── screens
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   ├── AddEntryScreen.js
│   ├── EditEntryScreen.js
│   └── SettingsScreen.js
├── theme
│   └── colors.js
└── utils
    ├── formatDate.js
    └── moodEmoji.js
```
