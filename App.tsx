import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import LoginScreen from './src/screens/LoginScreen';
import FarmerScreen from './src/screens/FarmerScreen';
import AdminScreen from './src/screens/AdminScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import AIScreen from './src/screens/AIScreen';
import SplashScreen from './src/screens/SplashScreen';

export type RootStackParamList = {
  Login: undefined;
  Farmer: undefined;
  Admin: undefined;
  History: undefined;
  AI: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Farmer" component={FarmerScreen} />
          <Stack.Screen name="Admin" component={AdminScreen} />
          <Stack.Screen name="History" component={HistoryScreen} />
          <Stack.Screen name="AI" component={AIScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
