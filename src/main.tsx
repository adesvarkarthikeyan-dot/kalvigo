import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { isNativeCapacitorApp } from './lib/utils';

// Register Service Worker for PWA installability on web only
if ('serviceWorker' in navigator && !isNativeCapacitorApp()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      if (process.env.NODE_ENV === 'production') {
        console.warn('SW registration skipped or failed:', err);
      }
    });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

