import React from "react";
import Link from "next/link";

export default function TermsAndConditionsPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Allgemeine Geschäftsbedingungen</h2>
            <p>Nutzungsbedingungen und AGB für die Inanspruchnahme der CorusBank-Dienste.</p>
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
            <h3>1. Einleitung</h3>
            <p>
              Willkommen bei der CorusBank AG. Diese Allgemeinen Geschäftsbedingungen regeln Ihren Zugriff auf und die Nutzung unserer Bankdienstleistungen, Webseite, mobilen Anwendung und digitalen Plattformen. Durch die Eröffnung eines Kontos stimmen Sie diesen Bedingungen vollständig zu.
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Kontonutzung & Berechtigung</h3>
            <p>
              Um ein aktives Konto bei der CorusBank zu führen, müssen Sie mindestens 18 Jahre alt sein, eine vollständige Identitätsprüfung (KYC) durchführen und die gesetzlichen Bestimmungen erfüllen. Sie sind dafür verantwortlich, Ihre Zugangsdaten vertraulich zu behandeln.
            </p>
          </section>

          <section className="legal-section">
            <h3>3. Zahlungsdienste & Debitkarten</h3>
            <p>
              Alle Online-Transaktionen, Überweisungen und Debitkartennutzungen werden unter Einhaltung der europäischen Zahlungsstandards (PSD2) ausgeführt. Karteninhaber müssen die Sicherheitsrichtlinien strikt befolgen.
            </p>
          </section>

          <section className="legal-section">
            <h3>4. Anwendbares Recht & Gerichtsstand</h3>
            <p>
              Diese Geschäftsbedingungen unterliegen österreichischem und europäischem Finanzrecht. Gerichtsstand für alle Streitigkeiten ist Wien, Österreich.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}