import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initCapacitorApp, isNativeCapacitorApp} from './utils/capacitor';

void initCapacitorApp();

if (!isNativeCapacitorApp()) {
  if (import.meta.env.PROD) {
    registerSW({immediate: true});
  } else if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      const hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) return;
        try {
          if (window.sessionStorage.getItem('wl_dev_sw_reloaded_v2')) return;
          window.sessionStorage.setItem('wl_dev_sw_reloaded_v2', '1');
        } catch {
          // Ignore sessionStorage errors
        }
        window.location.reload();
      });

      navigator.serviceWorker
        .register('/sw.js', {scope: '/', updateViaCache: 'none'})
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {
          // Ignore registration errors in restricted preview contexts
        });
    });
  }
}

createRoot(document.getElementById('root')!).render(<App />);
