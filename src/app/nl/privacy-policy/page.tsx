import React from "react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Privacybeleid</h2>
            <p>Hoe CorusBank uw persoonsgegevens verzamelt, verwerkt en beschermt.</p>
          </div>
          {/* <Link href="/nl/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Terug naar dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          <p className="legal-updated-date">Laatst bijgewerkt: 15 januari 2026</p>

          <section className="legal-section">
            <h3>1. Gegevensbescherming (AVG / GDPR)</h3>
            <p>
              CorusBank AG zet zich in voor de bescherming van uw privacy in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG).
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Verzamelde Gegevens</h3>
            <p>Wij verwerken de volgende categorieën gegevens om uw rekening veilig te beheren:</p>
            <ul>
              <li><strong>Identiteitsgegevens:</strong> Naam, geboortedatum, identiteitsdocumenten, e-mailadres.</li>
              <li><strong>Financiële gegevens:</strong> IBAN, saldo, transactiegeschiedenis.</li>
              <li><strong>Technische gegevens:</strong> IP-adres, browsertype, inlogtijdstippen.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h3>3. Uw Rechten</h3>
            <p>
              U heeft het recht op inzage, correctie of verwijdering van uw persoonsgegevens. Neem contact op via <strong>contact@corus-bank.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}