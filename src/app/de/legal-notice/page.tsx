import React from "react";
import Link from "next/link";

export default function LegalNoticePage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Impressum & Rechtliches</h2>
            <p>Offizielle Unternehmensangaben und gesetzliche Pflichtangaben.</p>
          </div>
          {/* <Link href="/de/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Zurück zum Dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          
          <section className="legal-section">
            <h3>Bankidentifikation</h3>
            <p><strong>CorusBank AG</strong></p>
            <p>Am Stadtpark 1, 1030 Wien, Österreich</p>
            <p><strong>Telefon:</strong> +43 1 90202</p>
            <p><strong>E-Mail:</strong> contact@corus-bank.com</p>
          </section>

          <section className="legal-section">
            <h3>Firmenbuch & Register</h3>
            <p><strong>Firmenbuchgericht:</strong> Handelsgericht Wien</p>
            <p><strong>Firmenbuchnummer:</strong> FN 482910 x</p>
            <p><strong>UID-Nummer:</strong> ATU73019284</p>
            <p><strong>SWIFT / BIC:</strong> SPBAATWWXXX</p>
          </section>

          <section className="legal-section">
            <h3>Aufsichtsbehörde</h3>
            <p>
              Finanzmarktaufsicht Österreich (FMA)<br />
              Otto-Wagner-Platz 5, 1090 Wien, Österreich<br />
              Web: <a href="https://www.fma.gv.at" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>www.fma.gv.at</a>
            </p>
          </section>

          <section className="legal-section">
            <h3>Einlagensicherung</h3>
            <p>
              Die CorusBank AG ist Mitglied der Einlagensicherung Austria GmbH. Einlagen sind bis zu 100.000 € pro Kunde abgesichert.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}