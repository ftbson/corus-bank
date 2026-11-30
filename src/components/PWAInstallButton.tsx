"use client";

import React, { useState, useEffect, useRef } from "react";

interface PWAInstallButtonProps {
  variant?: "floating" | "inline" | "banner" | "hero";
  className?: string;
  showText?: boolean;
}

export default function PWAInstallButton({
  variant = "floating",
  className = "",
  showText = true,
}: PWAInstallButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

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
        alert(
          "Pour installer l'application sur iOS :\n" +
          "1. Appuyez sur le bouton Partager (carré avec flèche vers le haut)\n" +
          "2. Faites défiler vers le bas\n" +
          "3. Sélectionnez 'Sur l'écran d'accueil'\n" +
          "4. Appuyez sur 'Ajouter'"
        );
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
        aria-label="Installer l'application Corus Bank"
        title="Installer l'application"
      >
        <span className="pwa-float-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        {showText && <span className="pwa-float-text">Installer l'app</span>}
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
        aria-label="Installer l'application Corus Bank"
      >
        <span className="pwa-hero-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        <span>
          <span className="pwa-hero-text">Installer l'app</span>
          <span className="pwa-hero-subtext">Accès rapide depuis l'écran d'accueil</span>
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
        aria-label="Installer l'application Corus Bank"
      >
        <span className="pwa-inline-icon"><i className="fa-solid fa-mobile-screen-button"></i></span>
        <span className="pwa-inline-text">Installer l'application</span>
        <span className="pwa-inline-arrow"><i className="fa-solid fa-arrow-right"></i></span>
      </button>
    );
  }

  // Banner variant
  if (variant === "banner") {
    if (!isInstallable || !showPrompt) return null;

    return (
      <div className="pwa-banner" ref={bannerRef} role="dialog" aria-label="Installer l'application">
        <div className="pwa-banner-content">
          <div className="pwa-banner-icon"><i className="fa-solid fa-mobile-screen-button"></i></div>
          <div className="pwa-banner-text">
            <strong>Installez Corus Bank</strong>
            <p>Accédez à vos comptes et services bancaires plus rapidement depuis votre écran d'accueil</p>
          </div>
          <div className="pwa-banner-actions">
            <button className="pwa-banner-btn-primary" onClick={handleInstall}>
              Installer
            </button>
            <button className="pwa-banner-btn-secondary" onClick={dismissBanner}>
              Plus tard
            </button>
          </div>
        </div>
        <button className="pwa-banner-close" onClick={dismissBanner} aria-label="Fermer">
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