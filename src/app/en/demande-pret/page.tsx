"use client";

import React from 'react';
import CreditApplicationForm from '@/components/CreditApplicationForm';
import '@/app/credit-form.css';

export default function LoanApplicationPage() {
  return (
    <div className="demande-pret-page">
      {/* Hero Section */}
      <section className="credit-form-hero">
        <div className="hero-content">
          <div className="hero-badge">Online Credit Application</div>
          <h1>Apply for your consumer loan</h1>
          <p className="hero-subtitle">
            Complete our secure form in 4 steps. No commitment, no account creation, response within 48h.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-shield-halved"></i></span>
              <span>100% secure</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-bolt"></i></span>
              <span>Fast response</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-file-contract"></i></span>
              <span>No commitment</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-percent"></i></span>
              <span>Competitive rates</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-step active">1</div>
            <div className="visual-step">2</div>
            <div className="visual-step">3</div>
            <div className="visual-step">4</div>
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="warning-banner">
        <div className="warning-content">
          <span className="warning-icon"><i className="fa-solid fa-triangle-exclamation"></i></span>
          <div className="warning-text">
            <strong>Legal warning:</strong> A loan commits you and must be repaid. Check your repayment capacity before committing.
            The lender must assess your solvency before granting the loan. This form does not constitute a loan offer.
            Compliant with Directive (EU) 2023/2225 on consumer credit agreements and Regulation (EU) 2016/679 (GDPR).
          </div>
        </div>
      </section>

      {/* Form Section */}
      <main className="form-main">
        <CreditApplicationForm />
      </main>

      {/* Info Section */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-file-lines"></i></div>
            <h3>Documents to prepare</h3>
            <ul>
              <li>Valid identity document</li>
              <li>Proof of address less than 3 months old</li>
              <li>Last 3 pay slips</li>
              <li>Latest tax notice</li>
              <li>Bank statements for 3 months</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-clock"></i></div>
            <h3>Processing times</h3>
            <ul>
              <li>Acknowledgement of receipt: immediate</li>
              <li>File review: 24-48h</li>
              <li>Advisor contact: within 48h</li>
              <li>Final decision: 5-10 days</li>
              <li>Funds release: within 48h after approval</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h3>Your guarantees</h3>
            <ul>
              <li>Encrypted data (GDPR)</li>
              <li>14-day withdrawal right</li>
              <li>No application fees</li>
              <li>Guaranteed fixed rate</li>
              <li>Free early repayment</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Need help with your application?</h2>
        <p>Our advisors are available to assist you</p>
        <a href="/en/contact" className="btn-primary">Contact us</a>
      </section>
    </div>
  );
}