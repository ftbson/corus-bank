import React from "react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      <div className="b99-finance-banner" style={{ marginBottom: "25px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div>
            <h2>Privacy Policy</h2>
            <p>How CorusBank collects, processes, and protects your personal data.</p>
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
            <h3>1. Data Protection Commitment (GDPR)</h3>
            <p>
              CorusBank AG is strictly committed to safeguarding your personal privacy in compliance with the General Data Protection Regulation (GDPR) and national data protection standards.
            </p>
          </section>

          <section className="legal-section">
            <h3>2. Information We Collect</h3>
            <p>We process the following categories of data to operate your bank account safely:</p>
            <ul>
              <li><strong>Identity Details:</strong> Full name, date of birth, identity documents, email address.</li>
              <li><strong>Financial Data:</strong> IBAN, account balance, transaction logs, debit card records.</li>
              <li><strong>Technical Logs:</strong> IP address, browser type, device identifiers, login timestamps.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h3>3. Purpose of Processing</h3>
            <p>Your information is exclusively processed to fulfill legal obligations, prevent financial fraud, process payment transactions, and provide continuous online account access.</p>
          </section>

          <section className="legal-section">
            <h3>4. Data Transfer & Security</h3>
            <p>
              We implement industry-grade encryption standards (SSL/TLS, EMV keys) to protect your records. CorusBank does not sell or lease user data to third-party advertisers under any circumstances.
            </p>
          </section>

          <section className="legal-section">
            <h3>5. Your Rights</h3>
            <p>
              Under GDPR, you hold the right to request access, correction, or deletion of your personal data, subject to statutory banking retention mandates. Contact our Data Protection Officer at <strong>contact@corus-bank.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}