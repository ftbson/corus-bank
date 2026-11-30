"use client";

import React from 'react';
import CreditApplicationForm from '@/components/CreditApplicationForm';
import '@/app/credit-form.css';

export default function KreditantragPage() {
  return (
    <div className="demande-pret-page">
      {/* Hero Section */}
      <section className="credit-form-hero">
        <div className="hero-content">
          <div className="hero-badge">Online-Kreditantrag</div>
          <h1>Beantragen Sie Ihren Verbraucherkredit</h1>
          <p className="hero-subtitle">
            Füllen Sie unser sicheres Formular in 4 Schritten aus. Ohne Verpflichtung, ohne Kontoerstellung, Antwort innerhalb von 48 Stunden.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-shield-halved"></i></span>
              <span>100% sicher</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-bolt"></i></span>
              <span>Schnelle Antwort</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-file-contract"></i></span>
              <span>Ohne Verpflichtung</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-percent"></i></span>
              <span>Wettbewerbsfähige Zinsen</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-step active">1</div>
            <div className="visual-step">2</div>
            <div className="visual-step">3</div>
            <div className="visual-step">4</div>
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="warning-banner">
        <div className="warning-content">
          <span className="warning-icon"><i className="fa-solid fa-triangle-exclamation"></i></span>
          <div className="warning-text">
            <strong>Rechtlicher Hinweis:</strong> Ein Kredit bindet Sie und muss zurückgezahlt werden. Prüfen Sie Ihre Rückzahlungsfähigkeit vor der Verpflichtung.
            Der Kreditgeber ist verpflichtet, Ihre Bonität vor der Kreditgewährung zu prüfen. Dieses Formular stellt kein Kreditangebot dar.
            Konform mit der Richtlinie (EU) 2023/2225 über Verbraucherkreditverträge und der Verordnung (EU) 2016/679 (DSGVO).
          </div>
        </div>
      </section>

      {/* Form Section */}
      <main className="form-main">
        <CreditApplicationForm />
      </main>

      {/* Info Section */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-file-lines"></i></div>
            <h3>Vorzubereitende Unterlagen</h3>
            <ul>
              <li>Gültiges Ausweisdokument</li>
              <li>Wohnsitznachweis nicht älter als 3 Monate</li>
              <li>Letzte 3 Gehaltsabrechnungen</li>
              <li>Letzter Steuerbescheid</li>
              <li>Kontoauszüge der letzten 3 Monate</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-clock"></i></div>
            <h3>Bearbeitungszeiten</h3>
            <ul>
              <li>Eingangsbestätigung: sofort</li>
              <li>Prüfung des Antrags: 24-48 Std.</li>
              <li>Kontakt durch Berater: innerhalb 48 Std.</li>
              <li>Endentscheidung: 5-10 Tage</li>
              <li>Auszahlung: innerhalb 48 Std. nach Zusage</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h3>Ihre Garantien</h3>
            <ul>
              <li>Verschlüsselte Daten (DSGVO)</li>
              <li>14-tägiges Widerrufsrecht</li>
              <li>Keine Bearbeitungsgebühren</li>
              <li>Garantierter Festzins</li>
              <li>Kostenlose vorzeitige Rückzahlung</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Brauchen Sie Hilfe bei Ihrem Antrag?</h2>
        <p>Unsere Berater stehen Ihnen zur Verfügung</p>
        <a href="/de/contact" className="btn-primary">Kontaktieren Sie uns</a>
      </section>
    </div>
  );
}