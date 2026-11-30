import React from "react";
import Link from "next/link";

export default function TermsAndConditionsPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Terms and Conditions</h2>
            <p>Terms of service and general conditions governing the use of CorusBank services.</p>
          </div>
          {/* <Link href="/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Back to dashboard
          </Link> */}
        </div>
      </div>

      <div className="b99-card-panel legal-content-card">
        <div className="panel-inner-padding legal-body-content">
          <p className="legal-updated-date">Last updated: January 15, 2026</p>

          <section className="legal-section">
            <h3>1. Introduction</h3>
            <p>
              Welcome to CorusBank AG. These Terms and Conditions govern your access to and use of our banking services, website, mobile application, and digital platforms. By opening an account or using our services, you agree to be bound by these terms in full.
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Account Usage & Eligibility</h3>
            <p>
              To hold an active account with CorusBank, you must be at least 18 years of age, provide complete identity verification (KYC), and satisfy regulatory compliance checks. You are responsible for maintaining the confidentiality of your credentials and account activities.
            </p>
          </section>

          <section className="legal-section">
            <h3>3. Payment Services & Debit Cards</h3>
            <p>
              All online transactions, wire transfers, and debit card usages are executed in compliance with European payment standards (PSD2). Cardholders must strictly follow security guidelines, including immediate reporting of loss, theft, or unauthorized transactions.
            </p>
          </section>

          <section className="legal-section">
            <h3>4. Service Availability & Modifications</h3>
            <p>
              CorusBank reserves the right to suspend or update services for system maintenance, security upgrades, or legal requirements. Notice will be given for major scheduled maintenance whenever reasonably possible.
            </p>
          </section>

          <section className="legal-section">
            <h3>5. Applicable Law & Jurisdiction</h3>
            <p>
              These Terms and Conditions are governed by Austrian and European financial laws. Any dispute arising from these services shall fall under the jurisdiction of the competent courts of Vienna, Austria.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}