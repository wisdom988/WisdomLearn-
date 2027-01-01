import {App} from '@capacitor/app';
import {Capacitor} from '@capacitor/core';
import {SplashScreen} from '@capacitor/splash-screen';
import {StatusBar, Style} from '@capacitor/status-bar';

let initialized = false;

export function isNativeCapacitorApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initCapacitorApp(): Promise<void> {
  if (initialized || !isNativeCapacitorApp()) {
    return;
  }
  initialized = true;

  try {
    await StatusBar.setStyle({style: Style.Dark});
    await StatusBar.setBackgroundColor({color: '#0F172A'});
  } catch {
    // Ignore StatusBar errors on unsupported platforms
  }

  try {
    await SplashScreen.hide();
  } catch {
    // Ignore SplashScreen errors if already hidden
  }

  try {
    await App.addListener('backButton', ({canGoBack}) => {
      if (canGoBack) {
        window.history.back();
      } else {
        void App.exitApp();
      }
    });
  } catch {
    // Ignore backButton listener errors
  }
}
