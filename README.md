# CropWise Mobile App

A mobile application built with React Native and Expo Go, designed for agricultural multi-cropping assistance. This app helps farmers and agricultural administrators manage farms, monitor soil health, plan crop rotations, and track farming history.

## 📱 Features

### Login Screen
- Secure authentication with demo credentials
- Beautiful UI with the CropWise branding
- Password visibility toggle
- Responsive design for all screen sizes

**Demo Credentials:**
- **Farmer Account:** 
  - ID: `farmer`
  - Password: `farmer123`
- **Admin Account:**
  - ID: `admin`
  - Password: `admin123`

### Farmer Screen
- **Multi-language Support:** Toggle between English and Filipino
- **Farm Management:** Select and manage multiple farms
- **Soil Health Monitoring:** 
  - Real-time soil nutrient levels (Nitrogen, Phosphorus, Potassium)
  - Salinity, acidity, moisture, and organic matter tracking
  - Visual progress bars and status indicators
- **Weather Forecast:** Current weather conditions and 4-day forecast
- **AI-Powered Crop Recommendations:** 
  - Intelligent crop selection based on soil and weather
  - Multi-cropping suggestions with companion planting advice
  - Detailed planting timeline
- **Farming History:** Track past and ongoing farming activities

### Admin Screen
- **Dashboard Overview:**
  - Total farms, active farmers, crop rules statistics
  - Average soil health tracking
- **Interactive Charts:**
  - Line chart for soil health trends over time
  - Pie chart for farm soil type distribution
  - Weather conditions overview
- **Farm Management:** View and manage all registered farms
- **Farmer Management:** Monitor farmers and their farm assignments
- **Crop Rules Engine:** AI-powered crop rotation recommendations with confidence scores
- **Data Export:** Export system data and logs

### History Screen
- **Farming Activity Tracking:**
  - View all past farming plans and activities
  - Status tracking (completed, in-progress, failed)
  - Revenue and yield tracking
  - Companion crop documentation
  - Detailed notes for each farming cycle
- **Success Rate Analytics:** Visual representation of farming performance
- **Agricultural Insights:** AI-generated recommendations based on history

## 🎨 Design Features

- **Color Scheme:**
  - Primary Green: `#84c059`
  - Background: `#f3eee6`
  - Text Colors: `#2e251f`, `#847062`, `#6b7280`
  - Status Colors: Green (success), Blue (in-progress), Red (failed), Yellow (warning)

- **Typography:** Inter font family for clean, modern readability
- **Icons:** Lucide React Native icons throughout the app
- **Responsive Layout:** Optimized for various screen sizes
- **Smooth Animations:** Native animations for better user experience

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app installed on your iOS or Android device

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd CropWiseApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - Install "Expo Go" app from the App Store (iOS) or Google Play Store (Android)
   - Scan the QR code displayed in your terminal or browser
   - The app will load on your device

### Alternative Run Commands
- **Run on Android emulator:** `npm run android`
- **Run on iOS simulator (macOS only):** `npm run ios`
- **Run on web browser:** `npm run web`

## 📂 Project Structure

```
CropWiseApp/
├── App.tsx                 # Main app component with navigation
├── src/
│   └── screens/
│       ├── LoginScreen.tsx      # Authentication screen
│       ├── FarmerScreen.tsx     # Farmer dashboard and features
│       ├── AdminScreen.tsx      # Admin dashboard with analytics
│       └── HistoryScreen.tsx    # Farming history tracking
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 📦 Dependencies

- **React Native & Expo:** Core framework
- **@react-navigation:** Navigation between screens
- **lucide-react-native:** Icon library
- **react-native-chart-kit:** Charts and data visualization
- **react-native-svg:** SVG support for charts
- **@expo-google-fonts/inter:** Typography
- **expo-linear-gradient:** Gradient backgrounds

## 🔧 Configuration

The app uses TypeScript for type safety and better developer experience. All screens are properly typed with TypeScript interfaces.

### Customization
- **Colors:** Edit the color values in StyleSheet definitions in each screen
- **Fonts:** Modify font families in the styles (currently using Inter)
- **Data:** Update the dummy data in each screen with real API calls

## 📱 Screens Overview

### 1. LoginScreen
- Clean authentication interface
- Toggle password visibility
- Navigates to Farmer or Admin screen based on credentials

### 2. FarmerScreen
- Progressive disclosure of features (farm selection → soil/weather → crops → suggestions)
- Language toggle (English/Filipino)
- Rich data visualization for soil health
- Weather forecast integration
- AI crop planning workflow

### 3. AdminScreen
- Comprehensive dashboard with tabs (Overview, Farms, Farmers, Rules)
- Interactive charts using react-native-chart-kit
- Data management and export capabilities
- Crop rules engine with confidence scores

### 4. HistoryScreen
- Historical farming data with status indicators
- Success rate analytics
- Detailed metrics for each farming cycle
- Agricultural insights and recommendations

## 🌟 Future Enhancements

- Real API integration for live data
- Push notifications for weather alerts and farming reminders
- Offline mode with local data storage
- GPS integration for precise farm location tracking
- Camera integration for crop health monitoring
- Social features for farmer community

## 🐛 Troubleshooting

- **App won't load:** Make sure your device and computer are on the same network
- **Charts not displaying:** Ensure react-native-svg is properly installed
- **Font not loading:** Wait for fonts to load before the app renders
- **TypeScript errors:** Run `npm install` again to ensure all types are installed

## 📄 License

This project was created as a mobile version of the CropWise web application.

## 👨‍💻 Development

Built with ❤️ using:
- React Native
- Expo
- TypeScript
- React Navigation
- Lucide Icons
- Chart Kit

---

**Note:** This is a demonstration app using dummy data. For production use, integrate with real backend APIs and databases.
