import React from "react";
import Link from "next/link";

export default function TermsAndConditionsPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Algemene Voorwaarden</h2>
            <p>Voorwaarden en bepalingen voor het gebruik van de diensten van CorusBank.</p>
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
            <h3>1. Inleiding</h3>
            <p>
              Welkom bij CorusBank AG. Deze Algemene Voorwaarden zijn van toepassing op uw toegang tot en gebruik van onze bankdiensten, website en mobiele applicatie. Door een rekening te openen, gaat u akkoord met deze voorwaarden.
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Accountgebruik & Voorwaarden</h3>
            <p>
              Om een rekening bij CorusBank te beheren, moet u minimaal 18 jaar oud zijn en de identiteitsverificatie (KYC) voltooien. U bent verantwoordelijk voor het geheimhouden van uw inloggegevens.
            </p>
          </section>

          <section className="legal-section">
            <h3>3. Betalingsdiensten & Betaalkaarten</h3>
            <p>
              Alle online transacties en kaartbetalingen worden uitgevoerd in overeenstemming met de Europese PSD2-regelgeving.
            </p>
          </section>

          <section className="legal-section">
            <h3>4. Toepasselijk recht</h3>
            <p>
              Op deze voorwaarden is Oostenrijks en Europees recht van toepassing. Geschillen vallen onder de bevoegdheid van de rechtbank in Wenen, Oostenrijk.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}