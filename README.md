# FitPulse - Fitness Tracking Mobile App

[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## 📸 Demo Video

[▶ Watch FitPulse Demo](./Screen%20Recording%202026-05-18%20154033.mp4)


## 📋 Overview

**FitPulse** is a comprehensive fitness tracking mobile application built with React Native and Expo. It helps users monitor their daily physical activity, analyze health metrics, and stay motivated on their wellness journey through real-time step tracking and insightful health analytics.

## ✨ Features

### Core Features
- 🚶 **Real-time Step Tracking** - Start/stop functionality with live step counter
- 📊 **Weekly Activity Charts** - Visual bar charts showing step history by day
- 💚 **BMI Calculator** - Visual scale with category indicators (Underweight, Normal, Overweight, Obese)
- ⚡ **Metabolism Tracking** - Efficiency percentage based on daily activity
- 🎯 **Intensity Monitor** - Active minutes tracking with daily goals
- 📈 **Daily Summary** - Steps, calories burned, and distance covered

### Technical Features
- 💾 **Automatic Data Persistence** - All data saved locally using AsyncStorage
- 🎨 **Modern UI** - Clean interface with smooth animated transitions
- 📱 **Cross-Platform** - Works seamlessly on both iOS and Android
- 🔄 **Real-time Updates** - Live progress bars and metrics

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router (File-based routing)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Icons**: Expo Vector Icons
- **Animations**: React Native Animated API
- **Version Control**: Git & GitHub
- **CI/CD**: GitHub Actions

## 📦 Installation

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/fitpulse.git
cd fitpulse
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npx expo start
```

4. **Run on your device**
- Scan QR code with Expo Go (Android)
- Scan QR code with Camera app (iOS)
- Or press `i` for iOS simulator / `a` for Android emulator

## 🎮 How to Use

### Home Screen
1. Tap **"Start Walking Tracking"** to begin counting steps
2. Steps increase automatically every 800ms (simulated walking)
3. Tap **"Stop Tracking"** to end your walking session
4. View your daily progress:
   - Total steps with goal percentage
   - Calories burned
   - Distance covered

### Weekly Streak
- Tap on day bubbles (MON-SUN) to mark workout days
- Visual feedback shows your weekly progress
- Motivational messages based on streak count

### Analysis Screen
- **BMI Section** - Your BMI value with visual scale indicator
- **Metabolism Section** - Efficiency percentage with donut chart
- **Intensity Section** - Active minutes with progress tracking
- **Today's Summary** - Quick view of all daily metrics
- **Weekly Activity** - Bar chart showing steps for each day

## 📁 Project Structure

```
fitpulse/
├── app/
│   ├── index.tsx              # Home screen (step tracking)
│   ├── analysis.tsx           # Analysis screen (health metrics)
│   ├── coach.tsx              # Coach screen (future feature)
│   └── _layout.tsx            # Root layout with tab navigation
├── contexts/
│   └── FitnessContext.tsx     # Global state management
├── assets/                    # Images and fonts
└── package.json              # Dependencies
```

## 🔄 Data Flow

1. **Step Counting** - User starts tracking → Steps increment → Real-time UI updates
2. **Data Persistence** - Steps saved to AsyncStorage → Persists across app sessions
3. **Metrics Calculation** - Steps converted to calories, distance, and active minutes
4. **Weekly History** - Daily steps stored → Displayed in bar chart format

## 🚀 Future Enhancements

- 🔐 **User Authentication** - Personal profiles with custom goals
- 🌐 **Cloud Sync** - Multi-device data synchronization
- 📱 **Health Kit Integration** - Apple Health & Google Fit
- 🏆 **Achievement System** - Badges and weekly challenges
- 📊 **Advanced Analytics** - Historical trends and insights
- 👥 **Social Features** - Share progress with friends
- 🎯 **Custom Goals** - Personalized step, calorie, and distance targets

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

