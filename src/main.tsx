import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import { SnackbarProvider } from 'notistack';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import ModalProvider from 'mui-modal-provider';
import defaultTheme from './theme.json';
import {
  createTheme,
  CssBaseline,
  ThemeOptions,
  ThemeProvider,
} from '@mui/material';
import Layout from './components/Layout';
import Map from './pages/Map';
import 'leaflet/dist/leaflet.css';

const emotionCache = createCache({
  key: 'emotion-cache', // Unique key to identify this cache
  prepend: true, //  Ensures styles are prepended to the head for higher priority
  speedy: true, // Improves performance by inserting styles with document.head.appendChild
});

const theme = createTheme(defaultTheme as ThemeOptions);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <ModalProvider>
          <SnackbarProvider
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route path="/map" element={<Map />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </SnackbarProvider>
        </ModalProvider>
      </ThemeProvider>
    </CacheProvider>
  </React.StrictMode>
);
