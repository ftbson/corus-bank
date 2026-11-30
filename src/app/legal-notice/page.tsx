import React from "react";
import Link from "next/link";

export default function LegalNoticePage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Legal Notice</h2>
            <p>Official corporate identification and mandatory regulatory disclosures.</p>
          </div>
          {/* <Link href="/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Back to dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          
          <section className="legal-section">
            <h3>Bank Identification</h3>
            <p><strong>CorusBank AG</strong></p>
            <p>Am Stadtpark 1, 1030 Vienna, Austria</p>
            <p><strong>Phone:</strong> +43 1 90202</p>
            <p><strong>Email:</strong> contact@corus-bank.com</p>
          </section>

          <section className="legal-section">
            <h3>Corporate & Regulatory Registry</h3>
            <p><strong>Commercial Register Court:</strong> Commercial Court Vienna (Handelsgericht Wien)</p>
            <p><strong>Commercial Register Number:</strong> FN 482910 x</p>
            <p><strong>VAT Identification Number:</strong> ATU73019284</p>
            <p><strong>SWIFT / BIC Code:</strong> SPBAATWWXXX</p>
          </section>

          <section className="legal-section">
            <h3>Supervisory Authority</h3>
            <p>
              Austrian Financial Market Authority (FMA - Finanzmarktaufsicht)<br />
              Otto-Wagner-Platz 5, 1090 Vienna, Austria<br />
              Web: <a href="https://www.fma.gv.at" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>www.fma.gv.at</a>
            </p>
          </section>

          <section className="legal-section">
            <h3>Deposit Guarantee Scheme</h3>
            <p>
              CorusBank AG is a member of the Einlagensicherung Austria GmbH guarantee system. Deposits are insured up to €100,000 per individual depositor pursuant to Austrian banking regulations.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}