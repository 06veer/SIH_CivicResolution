import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/utils/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

import { theme as customTheme } from './src/theme/theme';

const paperTheme = {
  ...customTheme,
  colors: {
    ...customTheme.colors,
    primary: customTheme.colors.primary,
    accent: customTheme.colors.primaryLight,
    background: customTheme.colors.background,
    surface: customTheme.colors.surface,
    text: customTheme.colors.text,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <AuthProvider>
          <AppNavigator />
          <StatusBar style="light" />
        </AuthProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
