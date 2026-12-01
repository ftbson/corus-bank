"use client";

import React from 'react';
import CreditApplicationForm from './CreditApplicationForm';
import '@/app/credit-form.css';

export default function LoanApplicationPage() {
  return (
    <div className="demande-pret-page">
      {/* Hero Section */}
      <section className="credit-form-hero">
        <div className="hero-content">
          <div className="hero-badge">Demande de crédit en ligne</div>
          <h1>Demandez votre prêt personnel</h1>
          <p className="hero-subtitle">
            Remplissez notre formulaire sécurisé en 4 étapes. Sans engagement ni création de compte, réponse sous 48 h.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-shield-halved"></i></span>
              <span>100 % sécurisé</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-bolt"></i></span>
              <span>Réponse rapide</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-file-contract"></i></span>
              <span>Sans engagement</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><i className="fa-solid fa-percent"></i></span>
              <span>Taux compétitifs</span>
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
            <strong>Avertissement légal :</strong> Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.
            Le prêteur doit évaluer votre solvabilité avant d&apos;accorder le crédit. Ce formulaire ne constitue pas une offre de crédit.
            Conforme à la directive (UE) 2023/2225 relative aux contrats de crédit aux consommateurs et au règlement (UE) 2016/679 (RGPD).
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
            <h3>Documents à préparer</h3>
            <ul>
              <li>Pièce d&apos;identité en cours de validité</li>
              <li>Justificatif de domicile de moins de 3 mois</li>
              <li>3 derniers bulletins de salaire</li>
              <li>Dernier avis d&apos;imposition</li>
              <li>Relevés bancaires des 3 derniers mois</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-clock"></i></div>
            <h3>Délais de traitement</h3>
            <ul>
              <li>Accusé de réception : immédiat</li>
              <li>Étude du dossier : 24 à 48 h</li>
              <li>Contact par un conseiller : sous 48 h</li>
              <li>Décision définitive : 5 à 10 jours</li>
              <li>Versement des fonds : sous 48 h après accord</li>
            </ul>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h3>Vos garanties</h3>
            <ul>
              <li>Données chiffrées (RGPD)</li>
              <li>Droit de rétractation de 14 jours</li>
              <li>Aucun frais de dossier</li>
              <li>Taux fixe garanti</li>
              <li>Remboursement anticipé sans frais</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Besoin d&apos;aide pour votre demande ?</h2>
        <p>Nos conseillers sont à votre disposition pour vous accompagner</p>
        <a href="/contact" className="btn-primary">Nous contacter</a>
      </section>
    </div>
  );
}