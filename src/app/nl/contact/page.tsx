"use client";

import React from "react";
import Link from "next/link";
import PWAInstallButton from '@/components/PWAInstallButton';
import { usePathname } from "next/navigation";
import '@/app/pwa-install.css';

export default function ContactPage() {
  const pathname = usePathname();
  const locale = "nl" as const;

  return (
    <div className="b99-view-wrapper legal-page-container">
      {/* BANNER */}
      <div className="b99-finance-banner" style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h2>Contact</h2>
            <p>Neem contact op met onze ondersteuning of bezoek ons hoofdkantoor.</p>
          </div>
          <Link href="/nl/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Terug naar dashboard
          </Link>
        </div>
      </div>

      <div className="contact-grid">
        {/* INFO CARD */}
        <div className="b99-card-panel contact-info-card">
          <div className="panel-inner-padding">
            <h3>Contactinformatie</h3>
            <p className="contact-intro">Heeft u een vraag of ondersteuning nodig? Neem rechtstreeks contact op via een van de onderstaande kanalen.</p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <i className="fa-solid fa-phone contact-icon"></i>
                <div>
                  <strong>Telefonische ondersteuning</strong>
                  <p><a href="tel:+4367858216163">+43 678 582 161 63</a></p>
                  <span>Ma - Vr: 8:00 tot 18:00 uur</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-envelope contact-icon"></i>
                <div>
                  <strong>E-mail</strong>
                  <p><a href="mailto:contact@corus-bank.com">contact@corus-bank.com</a></p>
                  <span>Reactie binnen 24 werkuren</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-location-dot contact-icon"></i>
                <div>
                  <strong>Hoofdkantoor</strong>
                  <p>CorusBank AG<br />Am Stadtpark 1, 1030 Wenen, Oostenrijk</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="b99-card-panel contact-form-card">
          <div className="panel-inner-padding">
            <h3>Stuur ons een bericht</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="fullName">Volledige naam</label>
                <input type="text" id="fullName" placeholder="Jan Jansen" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mailadres</label>
                <input type="email" id="email" placeholder="jan.jansen@example.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Onderwerp</label>
                <input type="text" id="subject" placeholder="Hoe kunnen we u helpen?" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Bericht</label>
                <textarea id="message" rows={5} placeholder="Schrijf hier uw bericht..." required></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Bericht verzenden
              </button>
            </form>
            <div style={{marginTop: "24px", textAlign: "center"}}>
              <PWAInstallButton variant="inline" showText={true} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}