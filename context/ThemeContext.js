import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Colors = {
  light: {
    background: '#f4f6f8',
    header: '#ffffff',
    text: '#1a1a1a',
    subText: '#636e72',
    card: '#ffffff',
    border: '#dcdde1',
    primary: '#3742fa',
    secondary: '#00b894',
    tabIcon: '#2d3436',
    inputBg: '#f1f2f6',
    shadow: '#b2bec3',
  },
  dark: {
    background: '#121212',
    header: '#1e1e1e',
    text: '#ffffff',
    subText: '#b2bec3',
    card: '#1e1e1e',
    border: '#333333',
    primary: '#5352ed',
    secondary: '#55efc4',
    tabIcon: '#dfe6e9',
    inputBg: '#2d3436',
    shadow: '#000000',
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('isDarkTheme');
      if (savedTheme !== null) {
        // String veriyi boolean'a güvenle çeviriyoruz
        setIsDark(savedTheme === 'true');
      }
    } catch (e) {
      console.log('Tema yüklenemedi:', e);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = async () => {
    const newMode = !isDark;
    setIsDark(newMode);
    try {
      // JSON.stringify yerine direkt string saklayarak hatayı engelliyoruz
      await AsyncStorage.setItem('isDarkTheme', newMode ? 'true' : 'false');
    } catch (e) {
      console.log('Tema kaydedilemedi:', e);
    }
  };

  const theme = isDark ? Colors.dark : Colors.light;

  if (loading) return null;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);