"use client";

import Link from "next/link";
import PWAInstallButton from '@/components/PWAInstallButton';
import { usePathname } from "next/navigation";
import '@/app/pwa-install.css';

export default function ContactPage() {
  const pathname = usePathname();
  const locale = "de" as const;

  return (
    <div className="b99-view-wrapper legal-page-container">
      {/* BANNER */}
      <div className="b99-finance-banner" style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h2>Kontakt</h2>
            <p>Treten Sie mit unserem Kundenservice in Kontakt oder besuchen Sie unsere Zentrale.</p>
          </div>
          <Link href="/de/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Zurück zum Dashboard
          </Link>
        </div>
      </div>

      <div className="contact-grid">
        {/* INFO CARD */}
        <div className="b99-card-panel contact-info-card">
          <div className="panel-inner-padding">
            <h3>Kontaktinformationen</h3>
            <p className="contact-intro">Haben Sie Fragen oder benötigen Sie Hilfe? Nutzen Sie einen der folgenden Wege, um uns zu erreichen.</p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <i className="fa-solid fa-phone contact-icon"></i>
                <div>
                  <strong>Telefonischer Support</strong>
                  <p><a href="tel:+4367858216163">+43 678 582 161 63</a></p>
                  <span>Mo - Fr: 8:00 bis 18:00 Uhr</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-envelope contact-icon"></i>
                <div>
                  <strong>E-Mail</strong>
                  <p><a href="mailto:contact@corus-bank.com">contact@corus-bank.com</a></p>
                  <span>Antwort innerhalb von 24 Werktagsstunden</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-location-dot contact-icon"></i>
                <div>
                  <strong>Hauptsitz</strong>
                  <p>CorusBank AG<br />Am Stadtpark 1, 1030 Wien, Österreich</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="b99-card-panel contact-form-card">
          <div className="panel-inner-padding">
            <h3>Nachricht senden</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="fullName">Vollständiger Name</label>
                <input type="text" id="fullName" placeholder="Max Mustermann" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-Mail-Adresse</label>
                <input type="email" id="email" placeholder="max.mustermann@example.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Betreff</label>
                <input type="text" id="subject" placeholder="Wie können wir Ihnen helfen?" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Nachricht</label>
                <textarea id="message" rows={5} placeholder="Schreiben Sie Ihre Nachricht hier..." required></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Nachricht absenden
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