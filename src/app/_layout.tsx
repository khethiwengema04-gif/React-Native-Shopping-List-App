import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { useColorScheme } from 'react-native';
import { Provider } from 'react-redux';

import ShoppingPersistence from '@/components/ShoppingPersistence';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { store } from '../redux/store';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [mounted, setMounted] = useState(false);


  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <ShoppingPersistence />
        <AnimatedSplashOverlay />
      </ThemeProvider>
    </Provider>
  );
}
