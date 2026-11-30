"use client";

import React from 'react';
import CreditApplicationForm from '@/components/CreditApplicationForm';
import '@/app/credit-form.css';

export default function LeningaanvraagPage() {
  return ( 
    <div className="demande-pret-page">
      {/* Hero Section */}
      <section className="credit-form-hero">
        <div className="hero-content">
          <div className="hero-badge">Online leningaanvraag</div>
          <h1>Vraag uw consumentenkrediet aan</h1>
          <p className="hero-subtitle">
            Vul ons veilige formulier in in 4 stappen. Zonder verplichting, zonder account aanmaken, reactie binnen 48 uur.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-shield-halved"></i></span>
              <span>100% veilig</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-bolt"></i></span>
              <span>Snelle reactie</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-file-contract"></i></span>
              <span>Zonder verplichting</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-percent"></i></span>
              <span>Concurrentieve tarieven</span>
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
            <strong>Wettelijke waarschuwing:</strong> Een lening verbindt u en moet worden terugbetaald. Controleer uw terugbetalingscapaciteit voordat u zich verbindt.
            De lener is verplicht uw solvabiliteit te beoordelen voordat de lening wordt toegekend. Dit formulier is geen leningaanbod.
            Conform Richtlijn (EU) 2023/2225 betreffende consumentenkredietovereenkomsten en Verordening (EU) 2016/679 (AVG).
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
            <h3>Te verzamelen documenten</h3>
            <ul>
              <li>Geldig identiteitsbewijs</li>
              <li>Bewijs van adres niet ouder dan 3 maanden</li>
              <li>Laatste 3 loonstroken</li>
              <li>Laatste belastingaanslag</li>
              <li>Bankafschriften van 3 maanden</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-clock"></i></div>
            <h3>Verwerkingstijden</h3>
            <ul>
              <li>Ontvangstbevestiging: direct</li>
              <li>Dossierstudie: 24-48 uur</li>
              <li>Contact adviseur: binnen 48 uur</li>
              <li>Eindbeslissing: 5-10 dagen</li>
              <li>Uitbetaling middelen: binnen 48 uur na akkoord</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h3>Uw garanties</h3>
            <ul>
              <li>Versleutelde gegevens (AVG)</li>
              <li>14-daagse herroepingsrecht</li>
              <li>Geen dossierkosten</li>
              <li>Gegarandeerd vast tarief</li>
              <li>Vrij voldoen van lening</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Heeft u hulp nodig bij uw aanvraag?</h2>
        <p>Onze adviseurs staan klaar om u te begeleiden</p>
        <a href="/nl/contact" className="btn-primary">Neem contact op</a>
      </section>
    </div>
  );
}