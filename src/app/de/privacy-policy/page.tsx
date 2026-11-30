import React from "react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Datenschutzerklärung</h2>
            <p>Wie die CorusBank Ihre personenbezogenen Daten erhebt, verarbeitet und schützt.</p>
          </div>
          {/* <Link href="/de/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Zurück zum Dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          <p className="legal-updated-date">Zuletzt aktualisiert: 15. Januar 2026</p>

          <section className="legal-section">
            <h3>1. Datenschutzverpflichtung (DSGVO)</h3>
            <p>
              Die CorusBank AG verpflichtet sich strikt zum Schutz Ihrer Privatsphäre gemäß der Datenschutz-Grundverordnung (DSGVO) und den nationalen Datenschutzbestimmungen.
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Erhobene Daten</h3>
            <p>Wir verarbeiten folgende Datenkategorien zur sicheren Kontoführung:</p>
            <ul>
              <li><strong>Identitätsdaten:</strong> Name, Geburtsdatum, Ausweisdokumente, E-Mail-Adresse.</li>
              <li><strong>Finanzdaten:</strong> IBAN, Kontostand, Transaktionsprotokolle, Debitkartendaten.</li>
              <li><strong>Technische Daten:</strong> IP-Adresse, Browsertyp, Gerätelinien, Login-Zeitstempel.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h3>3. Ihre Rechte</h3>
            <p>
              Gemäß DSGVO haben Sie das Recht auf Auskunft, Berichtigung oder Löschung Ihrer Daten. Kontaktieren Sie unseren Datenschutzbeauftragten unter <strong>contact@corus-bank.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}