import React from "react";
import Link from "next/link";

export default function LegalNoticePage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Juridische Kennisgeving</h2>
            <p>Officiële bedrijfsinformatie en wettelijke verplichte vermeldingen.</p>
          </div>
          {/* <Link href="/nl/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Terug naar dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          
          <section className="legal-section">
            <h3>Bankgegevens</h3>
            <p><strong>CorusBank AG</strong></p>
            <p>Am Stadtpark 1, 1030 Wenen, Oostenrijk</p>
            <p><strong>Telefoon:</strong> +43 1 90202</p>
            <p><strong>E-mail:</strong> contact@corus-bank.com</p>
          </section>

          <section className="legal-section">
            <h3>Handelsregister</h3>
            <p><strong>Handelsregister rechtbank:</strong> Handelsgericht Wien</p>
            <p><strong>Handelsregisternummer:</strong> FN 482910 x</p>
            <p><strong>Btw-nummer:</strong> ATU73019284</p>
            <p><strong>SWIFT / BIC:</strong> SPBAATWWXXX</p>
          </section>

          <section className="legal-section">
            <h3>Toezichthoudende Autoriteit</h3>
            <p>
              Finanzmarktaufsicht (FMA)<br />
              Otto-Wagner-Platz 5, 1090 Wenen, Oostenrijk<br />
              Web: <a href="https://www.fma.gv.at" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>www.fma.gv.at</a>
            </p>
          </section>

          <section className="legal-section">
            <h3>Depositogarantiestelsel</h3>
            <p>
              CorusBank AG is aangesloten bij de Einlagensicherung Austria GmbH. Deposito's zijn gegarandeerd tot € 100.000 per rekeninghouder.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}