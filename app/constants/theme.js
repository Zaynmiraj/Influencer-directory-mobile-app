// themes.js
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const greenTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#388E3C',
    secondary: '#66BB6A',
    background: '#F1F8E9',
    surface: '#ffffff',
    onPrimary: '#fff',
  },
};

export const blueTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1976D2',
    secondary: '#64B5F6',
    background: '#E3F2FD',
    surface: '#ffffff',
    onPrimary: '#fff',
  },
};

export const purpleTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#7B1FA2',
    secondary: '#BA68C8',
    background: '#F3E5F5',
    surface: '#ffffff',
    onPrimary: '#fff',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  dark: true,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#00ACC1',
    secondary: '#4DD0E1',
    background: '#121212',
    surface: '#1E1E1E',
    onPrimary: '#fff',
  },
};

export const lightTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#009688',
    secondary: '#80CBC4',
    background: '#FAFAFA',
    surface: '#ffffff',
    onPrimary: '#000',
  },
};

// Export a map of themes
export const THEMES = {
  green: greenTheme,
  blue: blueTheme,
  purple: purpleTheme,
  dark: darkTheme,
  light: lightTheme,
};
