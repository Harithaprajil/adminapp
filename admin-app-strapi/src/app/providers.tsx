'use client';

import { Provider as ReduxProvider } from 'react-redux';
import store from './store/store';

import { CacheProvider } from '@emotion/react';
import createEmotionCache from '@/emotion-cache'; // adjust if needed
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material';
import { useState, ReactNode } from 'react';

const theme = createTheme();

export default function Providers({ children }: { children: ReactNode }) {
  const [emotionCache] = useState(() => createEmotionCache());

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ReduxProvider store={store}>
          {children}
        </ReduxProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}
