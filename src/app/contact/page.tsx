"use client";

import React from "react";
import Link from "next/link";
import PWAInstallButton from '@/components/PWAInstallButton';
import '@/app/pwa-install.css';

export default function ContactPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      {/* BANNER */}
      <div className="b99-finance-banner" style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h2>Contact Us</h2>
            <p>Get in touch with our support team or visit our headquarters.</p>
          </div>
          <Link href="/dashboard" className="b99-details-back-btn" style={{ textDecoration: "none" }}>
            Back to dashboard
          </Link>
        </div>
      </div>

      <div className="contact-grid">  
        {/* INFO CARD */}
        <div className="b99-card-panel contact-info-card">
          <div className="panel-inner-padding">
            <h3>Contact Information</h3>
            <p className="contact-intro">Have a question or need assistance? Reach out to us directly through any of the channels below.</p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <i className="fa-solid fa-phone contact-icon"></i>
                <div>
                  <strong>Phone Support</strong>
                  <p><a href="tel:+4367858216163">+43 678 582 161 633</a></p>
                  <span>Mon - Fri: 8am to 6pm</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-envelope contact-icon"></i>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:contact@corus-bank.com">contact@corus-bank.com</a></p>
                  <span>We reply within 24 business hours</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-location-dot contact-icon"></i>
                <div>
                  <strong>Headquarters</strong>
                  <p>CorusBank AG<br />Am Stadtpark 1, 1030 Vienna, Austria</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="b99-card-panel contact-form-card">
          <div className="panel-inner-padding">
            <h3>Send us a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input type="text" id="fullName" placeholder="John Doe" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john.doe@example.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="How can we help you?" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="Write your message here..." required></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
            <div style={{marginTop: "24px", textAlign: "center"}}>
              <PWAInstallButton variant="inline" showText={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}