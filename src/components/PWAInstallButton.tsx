"use client";

import React, { useState, useEffect, useRef } from "react";

type Locale = "en" | "de" | "nl";

interface PWAInstallButtonProps {
  variant?: "floating" | "inline" | "banner" | "hero";
  className?: string;
  showText?: boolean;
  locale?: Locale;
}

const translations: Record<Locale, {
  installApp: string;
  installApplication: string;
  quickAccess: string;
  installCorusBank: string;
  accessAccountsFaster: string;
  install: string;
  later: string;
  close: string;
  iosInstructions: string;
}> = {
  en: {
    installApp: "Install app",
    installApplication: "Install application",
    quickAccess: "Quick access from home screen",
    installCorusBank: "Install Corus Bank",
    accessAccountsFaster: "Access your accounts and banking services faster from your home screen",
    install: "Install",
    later: "Later",
    close: "Close",
    iosInstructions: "To install the app on iOS:\n1. Tap the Share button (square with arrow up)\n2. Scroll down\n3. Select 'Add to Home Screen'\n4. Tap 'Add'"
  },
  de: {
    installApp: "App installieren",
    installApplication: "Anwendung installieren",
    quickAccess: "Schneller Zugriff vom Startbildschirm",
    installCorusBank: "Corus Bank installieren",
    accessAccountsFaster: "Greifen Sie schneller von Ihrem Startbildschirm auf Ihre Konten und Bankservices zu",
    install: "Installieren",
    later: "Später",
    close: "Schließen",
    iosInstructions: "So installieren Sie die App auf iOS:\n1. Tippen Sie auf die Teilen-Schaltfläche (Quadrat mit Pfeil nach oben)\n2. Scrollen Sie nach unten\n3. Wählen Sie 'Zum Home-Bildschirm hinzufügen'\n4. Tippen Sie auf 'Hinzufügen'"
  },
  nl: {
    installApp: "App installeren",
    installApplication: "Applicatie installeren",
    quickAccess: "Snelle toegang vanaf startscherm",
    installCorusBank: "Corus Bank installeren",
    accessAccountsFaster: "Toegang tot uw rekeningen en bankdiensten sneller vanaf uw startscherm",
    install: "Installeren",
    later: "Later",
    close: "Sluiten",
    iosInstructions: "Om de app op iOS te installeren:\n1. Tik op de Delen-knop (vierkant met pijl omhoog)\n2. Scroll naar beneden\n3. Selecteer 'Toevoegen aan startscherm'\n4. Tik op 'Toevoegen'"
  }
};

export default function PWAInstallButton({
  variant = "floating",
  className = "",
  showText = true,
  locale = "en"
}: PWAInstallButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const t = translations[locale];

  useEffect(() => {
    // Check if running on iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Check if already installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const isInWebAppiOS = (window.navigator as any).standalone === true;
    if (isStandalone || isInWebAppiOS) {
      setIsInstalled(true);
      return;
    }

    // Check if PWA criteria met
    const checkInstallable = () => {
      // For Chrome/Edge: check if beforeinstallprompt has fired
      // For Firefox/Safari: check if service worker is registered
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then(() => {
          setIsInstallable(true);
        });
      }
    };

    // Listen for beforeinstallprompt event (Chrome/Edge)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);

      // Auto-show banner after 10 seconds on first visit
      if (variant === "banner" && !localStorage.getItem('pwa-banner-dismissed')) {
        setTimeout(() => setShowPrompt(true), 10000);
      }
    };

    // Listen for appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      setShowPrompt(false);
      localStorage.setItem('pwa-installed', 'true');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Check if already installed via localStorage
    if (localStorage.getItem('pwa-installed')) {
      setIsInstalled(true);
    }

    checkInstallable();

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [variant]);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      // For browsers without beforeinstallprompt (Firefox, Safari)
      if (isIOS) {
        // Show iOS-specific instructions
        alert(t.iosInstructions);
      }
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }

    setDeferredPrompt(null);
    setIsInstallable(false);
    setShowPrompt(false);
  };

  const dismissBanner = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa-banner-dismissed', 'true');
  };

  // Don't render if already installed
  if (isInstalled) return null;

  // Floating button variant
  if (variant === "floating") {
    if (!isInstallable) return null;

    return (
      <button
        className={`pwa-float-btn ${className}`}
        onClick={handleInstall}
        aria-label={t.installCorusBank}
        title={t.installApp}
      >
        <span className="pwa-float-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        {showText && <span className="pwa-float-text">{t.installApp}</span>}
        <span className="pwa-float-pulse" />
      </button>
    );
  }

  // Hero button variant (for hero section with subtext)
  if (variant === "hero") {
    if (!isInstallable) return null;

    return (
      <button
        className={`pwa-hero-btn ${className}`}
        onClick={handleInstall}
        aria-label={t.installCorusBank}
      >
        <span className="pwa-hero-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        <span>
          <span className="pwa-hero-text">{t.installApp}</span>
          <span className="pwa-hero-subtext">{t.quickAccess}</span>
        </span>
      </button>
    );
  }

  // Inline button variant
  if (variant === "inline") {
    if (!isInstallable) return null;

    return (
      <button
        className={`pwa-inline-btn ${className}`}
        onClick={handleInstall}
        aria-label={t.installCorusBank}
      >
        <span className="pwa-inline-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        <span className="pwa-inline-text">{t.installApplication}</span>
        <span className="pwa-inline-arrow"><i className="fa-solid fa-arrow-right"></i></span>
      </button>
    );
  }

  // Banner variant
  if (variant === "banner") {
    if (!isInstallable || !showPrompt) return null;

    return (
      <div className="pwa-banner" ref={bannerRef} role="dialog" aria-label={t.installCorusBank}>
        <div className="pwa-banner-content">
          <div className="pwa-banner-icon"><i className="fa-solid fa-mobile-screen-button"></i></div>
          <div className="pwa-banner-text">
            <strong>{t.installCorusBank}</strong>
            <p>{t.accessAccountsFaster}</p>
          </div>
          <div className="pwa-banner-actions">
            <button className="pwa-banner-btn-primary" onClick={handleInstall}>
              {t.install}
            </button>
            <button className="pwa-banner-btn-secondary" onClick={dismissBanner}>
              {t.later}
            </button>
          </div>
        </div>
        <button className="pwa-banner-close" onClick={dismissBanner} aria-label={t.close}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
    );
  }

  return null;
}

// Type augmentation for BeforeInstallPromptEvent
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}