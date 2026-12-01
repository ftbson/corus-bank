"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  // Étape 1 : Identité
  lastName: string;
  birthName: string;
  firstName: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  idDocumentType: string;
  idDocumentNumber: string;
  idDocumentExpiry: string;
  taxIdNumber: string;
  familyStatus: string;
  dependentsCount: string;
  householdComposition: string;

  // Étape 2: Coordonnées
  address: string;
  postalCode: string;
  city: string;
  country: string;
  mobilePhone: string;
  landlinePhone: string;
  email: string;
  housingStatus: string;
  housingSince: string;
  rentOrMortgage: string;

  // Étape 3: Objet du crédit
  creditType: string;
  creditPurpose: string;
  requestedAmount: string;
  desiredDuration: string;
  maxMonthlyPayment: string;
  linkedToAsset: boolean;
  assetDescription: string;
  assetCashPrice: string;

  // Étape 4: Situation pro
  professionalStatus: string;
  profession: string;
  employer: string;
  employmentStartDate: string;
  contractType: string;
  contractEndDate: string;
  householdIncomes: IncomeData[];
}

interface IncomeData {
  type: string;
  applicant: string;
  coApplicant: string;
}

const INCOME_TYPES = [
  "Salaire / Traitement net",
  "Revenus d'activité indépendante",
  "Pensions / Retraites",
  "Allocations (chômage, handicap, etc.)",
  "Allocations familiales / Prestations",
  "Revenus locatifs / fonciers",
  "Pensions alimentaires reçues",
  "Autres revenus"
];

const FAMILY_STATUS_OPTIONS = [
  "Célibataire",
  "Marié(e) / Partenaire Pacsé(e)",
  "Divorcé(e) / Séparé(e)",
  "Veuf(ve)"
];

const HOUSING_STATUS_OPTIONS = [
  "Propriétaire",
  "Locataire",
  "Hébergé(e) à titre gratuit",
  "Autre"
];

const CREDIT_TYPE_OPTIONS = [
  "Prêt personnel (non affecté)",
  "Crédit affecté (auto, travaux…)",
  "Regroupement de crédits",
  "Autre"
];

const PROFESSIONAL_STATUS_OPTIONS = [
  "Salarié CDI",
  "Salarié CDD",
  "Intérimaire",
  "Fonctionnaire",
  "Indépendant / Profession libérale",
  "Retraité",
  "Chômeur",
  "Étudiant",
  "Sans activité",
  "Autre"
];

const ID_DOCUMENT_TYPES = [
  "Carte d'identité nationale",
  "Passeport",
  "Titre de séjour",
  "Autre"
];

const COUNTRIES = [
  "France", "Belgique", "Suisse", "Luxembourg", "Allemagne", "Espagne", "Italie", "Autre"
];

const NATIONALITIES = [
  "Française", "Belge", "Suisse", "Luxembourgeoise", "Allemande", "Espagnole", "Italienne", "Autre"
];

const initialFormData: FormData = {
  lastName: "", birthName: "", firstName: "", birthDate: "", birthPlace: "",
  nationality: "Française", idDocumentType: "Carte d'identité nationale", idDocumentNumber: "", idDocumentExpiry: "",
  taxIdNumber: "", familyStatus: "Célibataire", dependentsCount: "0", householdComposition: "1",
  address: "", postalCode: "", city: "", country: "France", mobilePhone: "", landlinePhone: "", email: "",
  housingStatus: "Locataire", housingSince: "", rentOrMortgage: "",
  creditType: "Prêt personnel (non affecté)", creditPurpose: "", requestedAmount: "", desiredDuration: "", maxMonthlyPayment: "",
  linkedToAsset: false, assetDescription: "", assetCashPrice: "",
  professionalStatus: "Salarié CDI", profession: "", employer: "", employmentStartDate: "", contractType: "", contractEndDate: "",
  householdIncomes: INCOME_TYPES.map(t => ({ type: t, applicant: "", coApplicant: "" }))
};

const steps = [
  { id: 1, title: "Identité du demandeur", subtitle: "Informations personnelles et pièce d'identité" },
  { id: 2, title: "Coordonnées & Domicile", subtitle: "Adresse, contact et situation de logement" },
  { id: 3, title: "Objet du crédit", subtitle: "Type, montant, durée et caractéristiques" },
  { id: 4, title: "Situation professionnelle", subtitle: "Emploi, revenus et charges du ménage" },
];

export default function CreditApplicationForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [applicationReference, setApplicationReference] = useState("");
  const [submitError, setSubmitError] = useState("");

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.lastName.trim()) newErrors.lastName = "Nom de famille requis";
      if (!formData.firstName.trim()) newErrors.firstName = "Prénom(s) requis";
      if (!formData.birthDate) newErrors.birthDate = "Date de naissance requise";
      if (!formData.birthPlace.trim()) newErrors.birthPlace = "Lieu de naissance requis";
      if (!formData.nationality.trim()) newErrors.nationality = "Nationalité requise";
      if (!formData.idDocumentType.trim()) newErrors.idDocumentType = "Type de pièce requis";
      if (!formData.idDocumentNumber.trim()) newErrors.idDocumentNumber = "Numéro de pièce requis";
      if (!formData.idDocumentExpiry) newErrors.idDocumentExpiry = "Date d'expiration requise";
      if (!formData.familyStatus) newErrors.familyStatus = "Situation familiale requise";
      if (formData.dependentsCount === "" || isNaN(Number(formData.dependentsCount))) newErrors.dependentsCount = "Nombre de personnes à charge requis";
      if (formData.householdComposition === "" || isNaN(Number(formData.householdComposition))) newErrors.householdComposition = "Composition du ménage requise";
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = "Adresse complète requise";
      if (!formData.postalCode.trim()) newErrors.postalCode = "Code postal requis";
      if (!formData.city.trim()) newErrors.city = "Ville requise";
      if (!formData.country.trim()) newErrors.country = "Pays requis";
      if (!formData.mobilePhone.trim()) newErrors.mobilePhone = "Téléphone mobile requis";
      if (!formData.email.trim()) newErrors.email = "Email requis";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Format email invalide";
      if (!formData.housingStatus) newErrors.housingStatus = "Statut de logement requis";
      if (!formData.housingSince) newErrors.housingSince = "Date d'emménagement requise";
    }

    if (step === 3) {
      if (!formData.creditType) newErrors.creditType = "Type de crédit requis";
      if (!formData.creditPurpose.trim()) newErrors.creditPurpose = "But précis du crédit requis";
      if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) newErrors.requestedAmount = "Montant valide requis";
      if (!formData.desiredDuration || Number(formData.desiredDuration) <= 0) newErrors.desiredDuration = "Durée valide requise";
    }

    if (step === 4) {
      if (!formData.professionalStatus) newErrors.professionalStatus = "Statut professionnel requis";
      if (!formData.profession.trim()) newErrors.profession = "Profession requise";
      const hasIncome = formData.householdIncomes.some(i => Number(i.applicant) > 0 || Number(i.coApplicant) > 0);
      if (!hasIncome) newErrors.householdIncomes = "Au moins un revenu doit être renseigné";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleIncomeChange = (index: number, field: 'applicant' | 'coApplicant', value: string) => {
    setFormData(prev => ({
      ...prev,
      householdIncomes: prev.householdIncomes.map((inc, i) =>
        i === index ? { ...inc, [field]: value } : inc
      )
    }));
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    // Valider toutes les étapes
    for (let i = 1; i <= 4; i++) {
      if (!validateStep(i)) {
        setCurrentStep(i);
        return;
      }
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/credit-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          dependentsCount: Number(formData.dependentsCount),
          householdComposition: Number(formData.householdComposition),
          rentOrMortgage: formData.rentOrMortgage === "" ? null : Number(formData.rentOrMortgage),
          requestedAmount: Number(formData.requestedAmount),
          desiredDuration: Number(formData.desiredDuration),
          maxMonthlyPayment: formData.maxMonthlyPayment === "" ? null : Number(formData.maxMonthlyPayment),
          assetCashPrice: formData.assetCashPrice === "" ? null : Number(formData.assetCashPrice),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setSubmitError(typeof data.error === "string" ? data.error : "Erreur lors de l'envoi");
        return;
      }

      if (typeof data.applicationId !== "string") throw new Error("Référence de demande manquante");
      setApplicationReference(`CR-${data.applicationId}`);
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="credit-form-success">
        <div className="success-icon"><i className="fa-solid fa-circle-check"></i></div>
        <h2>Demande envoyée avec succès !</h2>
        <p>Votre demande de crédit a bien été reçue. Un de nos conseillers vous contactera par email sous 48 heures pour étudier votre dossier.</p>
        <p className="reference">Référence de votre demande : <strong>{applicationReference}</strong></p>
        <button className="btn-primary" onClick={() => router.push("/")}>
          Retour à l&apos;accueil
        </button>
      </div>
    );
  }

  return (
    <div className="credit-form-container">
      {/* Progress Stepper */}
      <div className="credit-form-stepper">
        {steps.map((s, i) => (
          <div key={s.id} className={`step-item ${i + 1 < currentStep ? 'completed' : ''} ${i + 1 === currentStep ? 'active' : ''}`}>
            <div className="step-circle">
              {i + 1 < currentStep ? <i className="fa-solid fa-check"></i> : i + 1}
            </div>
            <div className="step-label">
              <span className="step-title">{s.title}</span>
              <span className="step-subtitle">{s.subtitle}</span>
            </div>
            {i < steps.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>

      <form className="credit-form" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
        {/* Step Content */}
        <div className="form-step animate-fade">
          {currentStep === 1 && <Step1Identity formData={formData} errors={errors} onChange={handleChange} />}
          {currentStep === 2 && <Step2Address formData={formData} errors={errors} onChange={handleChange} />}
          {currentStep === 3 && <Step3Credit formData={formData} errors={errors} onChange={handleChange} />}
          {currentStep === 4 && <Step4Professional formData={formData} errors={errors} onChange={handleChange} handleIncomeChange={handleIncomeChange} />}
        </div>

        {/* Navigation Buttons */}
        <div className="form-actions">
          {currentStep > 1 && (
            <button type="button" className="btn-secondary" onClick={prevStep}>
              ← Étape précédente
            </button>
          )}
          {currentStep < 4 && (
            <button type="button" className="btn-primary" onClick={nextStep}>
              Étape suivante →
            </button>
          )}
          {currentStep === 4 && (
            <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
            </button>
          )}
        </div>

        {submitError && <div className="form-error">{submitError}</div>}

        {/* Legal Notice */}
        <div className="legal-notice">
          <p><strong>Avertissement :</strong> Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.</p>
          <p>Le prêteur est tenu d&apos;évaluer votre solvabilité avant d&apos;accorder le crédit. Ce formulaire ne constitue pas une offre de crédit.</p>
          <p>Conforme à la Directive (UE) 2023/2225 et au Règlement (UE) 2016/679 (RGPD).</p>
        </div>
      </form>
    </div>
  );
}

// === STEP COMPONENTS ===

function Step1Identity({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>1. IDENTITÉ DU DEMANDEUR (Emprunteur principal)</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Nom de famille <span className="required">*</span></label>
          <input type="text" value={formData.lastName} onChange={e => onChange('lastName', e.target.value)} placeholder="Dupont" />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>
        <div className="form-group">
          <label>Nom de naissance (si différent)</label>
          <input type="text" value={formData.birthName} onChange={e => onChange('birthName', e.target.value)} placeholder="Martin" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Prénom(s) <span className="required">*</span></label>
          <input type="text" value={formData.firstName} onChange={e => onChange('firstName', e.target.value)} placeholder="Jean Marie" />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date de naissance <span className="required">*</span></label>
          <input type="date" value={formData.birthDate} onChange={e => onChange('birthDate', e.target.value)} max={new Date().toISOString().split('T')[0]} />
          {errors.birthDate && <span className="error">{errors.birthDate}</span>}
        </div>
        <div className="form-group">
          <label>Lieu de naissance <span className="required">*</span></label>
          <input type="text" value={formData.birthPlace} onChange={e => onChange('birthPlace', e.target.value)} placeholder="Paris, France" />
          {errors.birthPlace && <span className="error">{errors.birthPlace}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Nationalité <span className="required">*</span></label>
          <select value={formData.nationality} onChange={e => onChange('nationality', e.target.value)}>
            {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="form-divider">Pièce d&apos;identité</div>

      <div className="form-row">
        <div className="form-group">
          <label>Type de pièce <span className="required">*</span></label>
          <select value={formData.idDocumentType} onChange={e => onChange('idDocumentType', e.target.value)}>
            {ID_DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Numéro <span className="required">*</span></label>
          <input type="text" value={formData.idDocumentNumber} onChange={e => onChange('idDocumentNumber', e.target.value)} placeholder="12AB34567" />
          {errors.idDocumentNumber && <span className="error">{errors.idDocumentNumber}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date d&apos;expiration <span className="required">*</span></label>
          <input type="date" value={formData.idDocumentExpiry} onChange={e => onChange('idDocumentExpiry', e.target.value)} min={new Date().toISOString().split('T')[0]} />
          {errors.idDocumentExpiry && <span className="error">{errors.idDocumentExpiry}</span>}
        </div>
        <div className="form-group">
          <label>N° d&apos;identification fiscale (NIF/NIR)</label>
          <input type="text" value={formData.taxIdNumber} onChange={e => onChange('taxIdNumber', e.target.value)} placeholder="Selon pays" />
        </div>
      </div>

      <div className="form-divider">Situation familiale</div>

      <div className="form-row">
        <div className="form-group">
          <label>Situation familiale <span className="required">*</span></label>
          <select value={formData.familyStatus} onChange={e => onChange('familyStatus', e.target.value)}>
            {FAMILY_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Personnes à charge <span className="required">*</span></label>
          <input type="number" min="0" value={formData.dependentsCount} onChange={e => onChange('dependentsCount', e.target.value)} />
          {errors.dependentsCount && <span className="error">{errors.dependentsCount}</span>}
        </div>
        <div className="form-group">
          <label>Composition du ménage <span className="required">*</span></label>
          <input type="number" min="1" value={formData.householdComposition} onChange={e => onChange('householdComposition', e.target.value)} />
          {errors.householdComposition && <span className="error">{errors.householdComposition}</span>}
        </div>
      </div>
    </div>
  );
}

function Step2Address({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>2. COORDONNÉES ET DOMICILE</h3>

      <div className="form-group full-width">
        <label>Adresse complète <span className="required">*</span></label>
        <input type="text" value={formData.address} onChange={e => onChange('address', e.target.value)} placeholder="Rue, numéro, complément" />
        {errors.address && <span className="error">{errors.address}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Code postal <span className="required">*</span></label>
          <input type="text" value={formData.postalCode} onChange={e => onChange('postalCode', e.target.value)} placeholder="75001" />
          {errors.postalCode && <span className="error">{errors.postalCode}</span>}
        </div>
        <div className="form-group">
          <label>Ville <span className="required">*</span></label>
          <input type="text" value={formData.city} onChange={e => onChange('city', e.target.value)} placeholder="Paris" />
          {errors.city && <span className="error">{errors.city}</span>}
        </div>
        <div className="form-group">
          <label>Pays <span className="required">*</span></label>
          <select value={formData.country} onChange={e => onChange('country', e.target.value)}>
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Téléphone mobile <span className="required">*</span></label>
          <input type="tel" value={formData.mobilePhone} onChange={e => onChange('mobilePhone', e.target.value)} placeholder="+33 6 00 00 00 00" />
          {errors.mobilePhone && <span className="error">{errors.mobilePhone}</span>}
        </div>
        <div className="form-group">
          <label>Téléphone fixe</label>
          <input type="tel" value={formData.landlinePhone} onChange={e => onChange('landlinePhone', e.target.value)} placeholder="+33 1 00 00 00 00" />
        </div>
      </div>

      <div className="form-group full-width">
        <label>Adresse e-mail <span className="required">*</span></label>
        <input type="email" value={formData.email} onChange={e => onChange('email', e.target.value)} placeholder="jean.dupont@email.com" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-divider">Situation de logement</div>

      <div className="form-row">
        <div className="form-group">
          <label>Statut de logement <span className="required">*</span></label>
          <select value={formData.housingStatus} onChange={e => onChange('housingStatus', e.target.value)}>
            {HOUSING_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Depuis (MM/AAAA) <span className="required">*</span></label>
          <input type="text" value={formData.housingSince} onChange={e => onChange('housingSince', e.target.value)} placeholder="01/2020" pattern="(0[1-9]|1[0-2])/\d{4}" />
          {errors.housingSince && <span className="error">{errors.housingSince}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Loyer / mensualité crédit immobilier (€/mois)</label>
        <input type="number" min="0" step="0.01" value={formData.rentOrMortgage} onChange={e => onChange('rentOrMortgage', e.target.value)} placeholder="850" />
      </div>
    </div>
  );
}

function Step3Credit({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>3. OBJET ET CARACTÉRISTIQUES DE LA DEMANDE DE CRÉDIT</h3>

      <div className="form-group">
        <label>Type de crédit souhaité <span className="required">*</span></label>
        <select value={formData.creditType} onChange={e => onChange('creditType', e.target.value)}>
          {CREDIT_TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group full-width">
        <label>But précis du crédit <span className="required">*</span></label>
        <textarea value={formData.creditPurpose} onChange={e => onChange('creditPurpose', e.target.value)} rows={3} placeholder="ex: achat véhicule, travaux, trésorerie, mariage…" />
        {errors.creditPurpose && <span className="error">{errors.creditPurpose}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Montant total du crédit demandé <span className="required">*</span> (€)</label>
          <input type="number" min="100" step="100" value={formData.requestedAmount} onChange={e => onChange('requestedAmount', e.target.value)} placeholder="15000" />
          {errors.requestedAmount && <span className="error">{errors.requestedAmount}</span>}
        </div>
        <div className="form-group">
          <label>Durée souhaitée <span className="required">*</span> (mois)</label>
          <input type="number" min="6" max="360" value={formData.desiredDuration} onChange={e => onChange('desiredDuration', e.target.value)} placeholder="60" />
          {errors.desiredDuration && <span className="error">{errors.desiredDuration}</span>}
        </div>
        <div className="form-group">
          <label>Mensualité maximale souhaitée (€)</label>
          <input type="number" min="0" step="10" value={formData.maxMonthlyPayment} onChange={e => onChange('maxMonthlyPayment', e.target.value)} placeholder="300" />
        </div>
      </div>

      <div className="form-divider">Lien avec un bien ou service</div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" checked={formData.linkedToAsset} onChange={e => onChange('linkedToAsset', e.target.checked)} />
          <span>Le crédit est-il lié à un bien ou service précis ?</span>
        </label>
      </div>

      {formData.linkedToAsset && (
        <div className="form-row">
          <div className="form-group full-width">
            <label>Description du bien/service et prix au comptant (€)</label>
            <textarea value={formData.assetDescription} onChange={e => onChange('assetDescription', e.target.value)} rows={2} placeholder="ex: Véhicule neuf Peugeot 3008 - 32 500 €" />
          </div>
          <div className="form-group">
            <label>Prix au comptant (€)</label>
            <input type="number" min="0" step="100" value={formData.assetCashPrice} onChange={e => onChange('assetCashPrice', e.target.value)} placeholder="32500" />
          </div>
        </div>
      )}
    </div>
  );
}

function Step4Professional({ formData, errors, onChange, handleIncomeChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void; handleIncomeChange: (index: number, field: 'applicant' | 'coApplicant', value: string) => void }) {
  return (
    <div>
      <h3>4. SITUATION PROFESSIONNELLE ET REVENUS</h3>

      <div className="form-group">
        <label>Statut professionnel actuel <span className="required">*</span></label>
        <select value={formData.professionalStatus} onChange={e => onChange('professionalStatus', e.target.value)}>
          {PROFESSIONAL_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Profession / Métier <span className="required">*</span></label>
          <input type="text" value={formData.profession} onChange={e => onChange('profession', e.target.value)} placeholder="Ingénieur informatique" />
          {errors.profession && <span className="error">{errors.profession}</span>}
        </div>
        <div className="form-group">
          <label>Employeur / Structure</label>
          <input type="text" value={formData.employer} onChange={e => onChange('employer', e.target.value)} placeholder="Société ABC" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date d&apos;entrée en fonction (MM/AAAA)</label>
          <input type="text" value={formData.employmentStartDate} onChange={e => onChange('employmentStartDate', e.target.value)} placeholder="03/2018" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
        <div className="form-group">
          <label>Type de contrat</label>
          <input type="text" value={formData.contractType} onChange={e => onChange('contractType', e.target.value)} placeholder="CDI" />
        </div>
        <div className="form-group">
          <label>Fin de contrat (si CDD) (MM/AAAA)</label>
          <input type="text" value={formData.contractEndDate} onChange={e => onChange('contractEndDate', e.target.value)} placeholder="12/2024" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
      </div>

      <div className="form-divider">Revenus mensuels nets du ménage</div>
      <p className="form-help">Indiquer les montants nets perçus par le demandeur et le conjoint/co-emprunteur</p>

      <div className="income-table-container">
        <table className="income-table">
          <thead>
            <tr>
              <th>Type de revenu</th>
              <th>Demandeur (€)</th>
              <th>Conjoint / Co-emprunteur (€)</th>
            </tr>
          </thead>
          <tbody>
            {formData.householdIncomes.map((income, index) => (
              <tr key={index}>
                <td>{income.type}</td>
                <td>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={income.applicant}
                    onChange={e => handleIncomeChange(index, 'applicant', e.target.value)}
                    placeholder="0"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={income.coApplicant}
                    onChange={e => handleIncomeChange(index, 'coApplicant', e.target.value)}
                    placeholder="0"
                  />
                </td>
              </tr>
            ))}
            <tr className="total-row">
              <td><strong>TOTAL REVENUS MENSUELS</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.applicant || 0), 0).toLocaleString("fr-FR")} €</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.coApplicant || 0), 0).toLocaleString("fr-FR")} €</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      {errors.householdIncomes && <div className="error income-error">{errors.householdIncomes}</div>}
    </div>
  );
}