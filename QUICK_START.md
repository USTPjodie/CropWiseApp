# CropWise Mobile App - Quick Start Guide

## 🎯 How to Run the App on Your Phone

### Step 1: Install Expo Go
1. Open the **App Store** (iOS) or **Google Play Store** (Android)
2. Search for **"Expo Go"**
3. Download and install the app

### Step 2: Start the Development Server
The server is already running! You should see a QR code in your terminal.

### Step 3: Scan the QR Code
- **Android Users:** Open the Expo Go app and tap "Scan QR Code"
- **iOS Users:** Open your Camera app and point it at the QR code
- The app will load automatically on your device

## 📱 Testing the App

### Login Credentials

**Farmer Account:**
- User ID: `farmer`
- Password: `farmer123`

**Admin Account:**
- User ID: `admin`
- Password: `admin123`

## 🧭 Navigation Flow

### Farmer Journey:
1. Login with farmer credentials
2. Select a farm (Kalinawan Farm or Malasag Organic Farm)
3. Click "Select Farm" button
4. View soil health and weather data
5. Click "Generate AI Plan" button
6. Select a crop (Tomato or Eggplant)
7. Click "Select Crop" button
8. View multi-cropping suggestions
9. Click "Start Farming" to save and view history

### Admin Journey:
1. Login with admin credentials
2. Explore dashboard statistics
3. Switch between tabs: Overview, Farms, Farmers, Rules
4. View charts and analytics
5. Manage farms and farmers

### History:
- From Farmer screen, tap the "History" pill at the top
- View all farming activities with status tracking
- Tap "View Details" on any farming plan

## 🎨 Features to Test

### ✅ Login Screen
- Toggle password visibility with the eye icon
- Test both farmer and admin login
- Invalid credentials show an error

### ✅ Farmer Screen
- Toggle language (English ↔ Filipino) using the Globe icon
- Progressive workflow with clear action buttons
- Responsive soil health cards with progress bars
- Weather forecast cards
- Companion crop suggestions with color-coded benefits

### ✅ Admin Screen
- 4 stat cards showing farm metrics
- Tab navigation (swipe or tap)
- Interactive line chart (soil health trends)
- Pie chart (farm distribution)
- Weather conditions grid
- Farm/Farmer management cards

### ✅ History Screen
- Success rate statistics
- Color-coded status badges (Green=completed, Blue=active, Red=failed)
- Detailed farming metrics
- Companion crop tags
- Back button to return to Farmer screen

## 🔧 Troubleshooting

### Can't See the QR Code?
- Press `r` in the terminal to reload
- The QR code should appear above the menu options

### App Won't Load?
- Make sure your phone and computer are on the **same WiFi network**
- Try restarting the Expo server (Ctrl+C, then `npm start` again)

### Charts Not Showing?
- This is normal on first load - wait a few seconds for the chart library to load
- Navigate to another tab and back to refresh

### Package Version Warnings?
- These are safe to ignore for development/testing
- The app will work correctly with current versions

## 📊 What to Expect

### Design Elements Matching Web App:
- ✅ Same color scheme (#84c059 green, #f3eee6 background)
- ✅ Same Sprout icon and branding
- ✅ Same layout structure and sections
- ✅ Same fonts (Inter family)
- ✅ Same data and content
- ✅ Same workflow and user journey

### Mobile-Optimized Features:
- Native scrolling and touch interactions
- Responsive layouts for all screen sizes
- Native alerts and modals
- Smooth animations
- Keyboard-aware inputs

## 🎉 Enjoy Testing!

The app is fully functional and ready to use. All screens, navigation, and features are working as expected. You can navigate between all screens and test the complete farming workflow.

**Note:** This is a development build using dummy data. All data will reset when you reload the app.

---

**Need Help?** Check the main README.md for more detailed information about features and project structure.
