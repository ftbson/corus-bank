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
  "Nettogehalt / Nettolohn",
  "Einkommen aus selbstständiger Tätigkeit",
  "Renten / Pensionen",
  "Leistungen (Arbeitslosigkeit, Behinderung usw.)",
  "Kindergeld / Sozialleistungen",
  "Miet- / Einkünfte aus Immobilien",
  "Erhaltener Unterhalt",
  "Sonstige Einkünfte"
];

const FAMILY_STATUS_OPTIONS = [
  "Ledig",
  "Verheiratet / eingetragene Lebenspartnerschaft",
  "Geschieden / getrennt lebend",
  "Verwitwet"
];

const HOUSING_STATUS_OPTIONS = [
  "Eigentümer/in",
  "Mieter/in",
  "Kostenlos untergebracht",
  "Sonstiges"
];

const CREDIT_TYPE_OPTIONS = [
  "Privatdarlehen (ohne Zweckbindung)",
  "Zweckgebundener Kredit (Auto, Renovierung …)",
  "Kreditumschuldung",
  "Sonstiges"
];

const PROFESSIONAL_STATUS_OPTIONS = [
  "Unbefristet angestellt",
  "Befristet angestellt",
  "Zeitarbeiter/in",
  "Beamter/Beamtin",
  "Selbstständig / Freiberufler/in",
  "Im Ruhestand",
  "Arbeitslos",
  "Student/in",
  "Derzeit nicht berufstätig",
  "Sonstiges"
];

const ID_DOCUMENT_TYPES = [
  "Personalausweis",
  "Reisepass",
  "Aufenthaltstitel",
  "Sonstiges"
];

const COUNTRIES = [
  "Frankreich",
  "Belgien",
  "Schweiz",
  "Luxemburg",
  "Deutschland",
  "Spanien",
  "Italien",
  "Sonstiges"
];

const NATIONALITIES = [
  "Französisch",
  "Belgisch",
  "Schweizerisch",
  "Luxemburgisch",
  "Deutsch",
  "Spanisch",
  "Italienisch",
  "Sonstige"
];

const initialFormData: FormData = {
  lastName: "", birthName: "", firstName: "", birthDate: "", birthPlace: "",
  nationality: "Französisch", idDocumentType: "Personalausweis", idDocumentNumber: "", idDocumentExpiry: "",
  taxIdNumber: "", familyStatus: "Ledig", dependentsCount: "0", householdComposition: "1",
  address: "", postalCode: "", city: "", country: "Frankreich", mobilePhone: "", landlinePhone: "", email: "",
  housingStatus: "Mieter/in", housingSince: "", rentOrMortgage: "",
  creditType: "Privatdarlehen (ohne Zweckbindung)", creditPurpose: "", requestedAmount: "", desiredDuration: "", maxMonthlyPayment: "",
  linkedToAsset: false, assetDescription: "", assetCashPrice: "",
  professionalStatus: "Unbefristet angestellt", profession: "", employer: "", employmentStartDate: "", contractType: "", contractEndDate: "",
  householdIncomes: INCOME_TYPES.map(t => ({ type: t, applicant: "", coApplicant: "" }))
};

const steps = [
  { id: 1, title: "Identität des Antragstellers", subtitle: "Persönliche Angaben und Ausweisdokument" },
  { id: 2, title: "Kontaktdaten \u0026 Wohnsitz", subtitle: "Adresse, Kontakt und Wohnsituation" },
  { id: 3, title: "Kreditvorhaben", subtitle: "Art, Betrag, Laufzeit und Einzelheiten" },
  { id: 4, title: "Berufliche Situation", subtitle: "Beruf, Einkommen und Haushaltsausgaben" }
];

export default function CreditApplicationForm() {
  const homePath = "/de";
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
      if (!formData.lastName.trim()) newErrors.lastName = "Nachname ist erforderlich";
      if (!formData.firstName.trim()) newErrors.firstName = "Vorname ist erforderlich";
      if (!formData.birthDate) newErrors.birthDate = "Geburtsdatum ist erforderlich";
      if (!formData.birthPlace.trim()) newErrors.birthPlace = "Geburtsort ist erforderlich";
      if (!formData.nationality.trim()) newErrors.nationality = "Staatsangehörigkeit ist erforderlich";
      if (!formData.idDocumentType.trim()) newErrors.idDocumentType = "Ausweisart ist erforderlich";
      if (!formData.idDocumentNumber.trim()) newErrors.idDocumentNumber = "Ausweisnummer ist erforderlich";
      if (!formData.idDocumentExpiry) newErrors.idDocumentExpiry = "Ablaufdatum ist erforderlich";
      if (!formData.familyStatus) newErrors.familyStatus = "Familienstand ist erforderlich";
      if (formData.dependentsCount === "" || isNaN(Number(formData.dependentsCount))) newErrors.dependentsCount = "Anzahl der unterhaltsberechtigten Personen ist erforderlich";
      if (formData.householdComposition === "" || isNaN(Number(formData.householdComposition))) newErrors.householdComposition = "Haushaltsgröße ist erforderlich";
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = "Vollständige Adresse ist erforderlich";
      if (!formData.postalCode.trim()) newErrors.postalCode = "Postleitzahl ist erforderlich";
      if (!formData.city.trim()) newErrors.city = "Ort ist erforderlich";
      if (!formData.country.trim()) newErrors.country = "Land ist erforderlich";
      if (!formData.mobilePhone.trim()) newErrors.mobilePhone = "Mobiltelefonnummer ist erforderlich";
      if (!formData.email.trim()) newErrors.email = "E-Mail-Adresse ist erforderlich";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein";
      if (!formData.housingStatus) newErrors.housingStatus = "Wohnstatus ist erforderlich";
      if (!formData.housingSince) newErrors.housingSince = "Einzugsdatum ist erforderlich";
    }

    if (step === 3) {
      if (!formData.creditType) newErrors.creditType = "Kreditart ist erforderlich";
      if (!formData.creditPurpose.trim()) newErrors.creditPurpose = "Bitte geben Sie den Verwendungszweck des Kredits an";
      if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) newErrors.requestedAmount = "Bitte geben Sie einen gültigen Betrag ein";
      if (!formData.desiredDuration || Number(formData.desiredDuration) <= 0) newErrors.desiredDuration = "Bitte geben Sie eine gültige Laufzeit ein";
    }

    if (step === 4) {
      if (!formData.professionalStatus) newErrors.professionalStatus = "Berufsstatus ist erforderlich";
      if (!formData.profession.trim()) newErrors.profession = "Beruf ist erforderlich";
      const hasIncome = formData.householdIncomes.some(i => Number(i.applicant) > 0 || Number(i.coApplicant) > 0);
      if (!hasIncome) newErrors.householdIncomes = "Bitte geben Sie mindestens eine Einkommensquelle an";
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
        setSubmitError(typeof data.error === "string" ? data.error : "Antrag konnte nicht gesendet werden. Bitte versuchen Sie es erneut.");
        return;
      }

      if (typeof data.applicationId !== "string") throw new Error("Antragsnummer fehlt");
      setApplicationReference(`CR-${data.applicationId}`);
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Verbindungsfehler. Bitte versuchen Sie es erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="credit-form-success">
        <div className="success-icon"><i className="fa-solid fa-circle-check"></i></div>
        <h2>Ihr Antrag wurde erfolgreich übermittelt!</h2>
        <p>Wir haben Ihren Kreditantrag erhalten. Einer unserer Berater wird Sie innerhalb von 48 Stunden per E-Mail kontaktieren, um Ihren Antrag zu prüfen.</p>
        <p className="reference">Referenz Ihres Antrags: <strong>{applicationReference}</strong></p>
        <button className="btn-primary" onClick={() => router.push(homePath)}>
          Zurück zur Startseite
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

      <form lang="de" className="credit-form" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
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
              ← Vorheriger Schritt
            </button>
          )}
          {currentStep < 4 && (
            <button type="button" className="btn-primary" onClick={nextStep}>
              Nächster Schritt →
            </button>
          )}
          {currentStep === 4 && (
            <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
              {isSubmitting ? "Wird gesendet..." : "Antrag absenden"}
            </button>
          )}
        </div>

        {submitError && <div className="form-error">{submitError}</div>}

        {/* Legal Notice */}
        <div className="legal-notice">
          <p><strong>Wichtiger Hinweis:</strong> Ein Kredit verpflichtet zur Rückzahlung. Prüfen Sie vorab, ob Sie die Raten tragen können.</p>
          <p>Der Kreditgeber muss Ihre Kreditwürdigkeit vor der Kreditvergabe prüfen. Dieses Formular stellt kein Kreditangebot dar.</p>
          <p>Im Einklang mit der Richtlinie (EU) 2023/2225 und der Verordnung (EU) 2016/679 (DSGVO).</p>
        </div>
      </form>
    </div>
  );
}

// === STEP COMPONENTS ===

function Step1Identity({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>1. IDENTITÄT DES ANTRAGSTELLERS (Hauptkreditnehmer)</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Nachname <span className="required">*</span></label>
          <input type="text" value={formData.lastName} onChange={e => onChange('lastName', e.target.value)} placeholder="Müller" />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>
        <div className="form-group">
          <label>Geburtsname (falls abweichend)</label>
          <input type="text" value={formData.birthName} onChange={e => onChange('birthName', e.target.value)} placeholder="Schneider" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Vorname(n) <span className="required">*</span></label>
          <input type="text" value={formData.firstName} onChange={e => onChange('firstName', e.target.value)} placeholder="Anna Maria" />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Geburtsdatum <span className="required">*</span></label>
          <input type="date" value={formData.birthDate} onChange={e => onChange('birthDate', e.target.value)} max={new Date().toISOString().split('T')[0]} />
          {errors.birthDate && <span className="error">{errors.birthDate}</span>}
        </div>
        <div className="form-group">
          <label>Geburtsort <span className="required">*</span></label>
          <input type="text" value={formData.birthPlace} onChange={e => onChange('birthPlace', e.target.value)} placeholder="Berlin, Deutschland" />
          {errors.birthPlace && <span className="error">{errors.birthPlace}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Staatsangehörigkeit <span className="required">*</span></label>
          <select value={formData.nationality} onChange={e => onChange('nationality', e.target.value)}>
            {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="form-divider">Ausweisdokument</div>

      <div className="form-row">
        <div className="form-group">
          <label>Ausweisart <span className="required">*</span></label>
          <select value={formData.idDocumentType} onChange={e => onChange('idDocumentType', e.target.value)}>
            {ID_DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Nummer <span className="required">*</span></label>
          <input type="text" value={formData.idDocumentNumber} onChange={e => onChange('idDocumentNumber', e.target.value)} placeholder="12AB34567" />
          {errors.idDocumentNumber && <span className="error">{errors.idDocumentNumber}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Ablaufdatum <span className="required">*</span></label>
          <input type="date" value={formData.idDocumentExpiry} onChange={e => onChange('idDocumentExpiry', e.target.value)} min={new Date().toISOString().split('T')[0]} />
          {errors.idDocumentExpiry && <span className="error">{errors.idDocumentExpiry}</span>}
        </div>
        <div className="form-group">
          <label>Steueridentifikationsnummer</label>
          <input type="text" value={formData.taxIdNumber} onChange={e => onChange('taxIdNumber', e.target.value)} placeholder="Je nach Land" />
        </div>
      </div>

      <div className="form-divider">Familienstand</div>

      <div className="form-row">
        <div className="form-group">
          <label>Familienstand <span className="required">*</span></label>
          <select value={formData.familyStatus} onChange={e => onChange('familyStatus', e.target.value)}>
            {FAMILY_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Unterhaltsberechtigte Personen <span className="required">*</span></label>
          <input type="number" min="0" value={formData.dependentsCount} onChange={e => onChange('dependentsCount', e.target.value)} />
          {errors.dependentsCount && <span className="error">{errors.dependentsCount}</span>}
        </div>
        <div className="form-group">
          <label>Haushaltsgröße <span className="required">*</span></label>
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
      <h3>2. KONTAKTDATEN UND WOHNSITZ</h3>

      <div className="form-group full-width">
        <label>Vollständige Adresse <span className="required">*</span></label>
        <input type="text" value={formData.address} onChange={e => onChange('address', e.target.value)} placeholder="Straße, Hausnummer, Adresszusatz" />
        {errors.address && <span className="error">{errors.address}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Postleitzahl <span className="required">*</span></label>
          <input type="text" value={formData.postalCode} onChange={e => onChange('postalCode', e.target.value)} placeholder="10115" />
          {errors.postalCode && <span className="error">{errors.postalCode}</span>}
        </div>
        <div className="form-group">
          <label>Ort <span className="required">*</span></label>
          <input type="text" value={formData.city} onChange={e => onChange('city', e.target.value)} placeholder="Berlin" />
          {errors.city && <span className="error">{errors.city}</span>}
        </div>
        <div className="form-group">
          <label>Land <span className="required">*</span></label>
          <select value={formData.country} onChange={e => onChange('country', e.target.value)}>
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Mobiltelefon <span className="required">*</span></label>
          <input type="tel" value={formData.mobilePhone} onChange={e => onChange('mobilePhone', e.target.value)} placeholder="+49 1512 3456789" />
          {errors.mobilePhone && <span className="error">{errors.mobilePhone}</span>}
        </div>
        <div className="form-group">
          <label>Festnetztelefon</label>
          <input type="tel" value={formData.landlinePhone} onChange={e => onChange('landlinePhone', e.target.value)} placeholder="+49 30 12345678" />
        </div>
      </div>

      <div className="form-group full-width">
        <label>E-Mail-Adresse <span className="required">*</span></label>
        <input type="email" value={formData.email} onChange={e => onChange('email', e.target.value)} placeholder="name@beispiel.de" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-divider">Wohnsituation</div>

      <div className="form-row">
        <div className="form-group">
          <label>Wohnstatus <span className="required">*</span></label>
          <select value={formData.housingStatus} onChange={e => onChange('housingStatus', e.target.value)}>
            {HOUSING_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Seit (MM/JJJJ) <span className="required">*</span></label>
          <input type="text" value={formData.housingSince} onChange={e => onChange('housingSince', e.target.value)} placeholder="01/2020" pattern="(0[1-9]|1[0-2])/\d{4}" />
          {errors.housingSince && <span className="error">{errors.housingSince}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Miete / monatliche Immobilienkreditrate (€/Monat)</label>
        <input type="number" min="0" step="0.01" value={formData.rentOrMortgage} onChange={e => onChange('rentOrMortgage', e.target.value)} placeholder="850" />
      </div>
    </div>
  );
}

function Step3Credit({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>3. KREDITZWECK UND ANTRAGSDETAILS</h3>

      <div className="form-group">
        <label>Gewünschte Kreditart <span className="required">*</span></label>
        <select value={formData.creditType} onChange={e => onChange('creditType', e.target.value)}>
          {CREDIT_TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group full-width">
        <label>Genauer Verwendungszweck <span className="required">*</span></label>
        <textarea value={formData.creditPurpose} onChange={e => onChange('creditPurpose', e.target.value)} rows={3} placeholder="z. B. Autokauf, Renovierung, laufende Ausgaben, Hochzeit …" />
        {errors.creditPurpose && <span className="error">{errors.creditPurpose}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Beantragter Gesamtkreditbetrag <span className="required">*</span> (€)</label>
          <input type="number" min="100" step="100" value={formData.requestedAmount} onChange={e => onChange('requestedAmount', e.target.value)} placeholder="15000" />
          {errors.requestedAmount && <span className="error">{errors.requestedAmount}</span>}
        </div>
        <div className="form-group">
          <label>Gewünschte Laufzeit <span className="required">*</span> (Monate)</label>
          <input type="number" min="6" max="360" value={formData.desiredDuration} onChange={e => onChange('desiredDuration', e.target.value)} placeholder="60" />
          {errors.desiredDuration && <span className="error">{errors.desiredDuration}</span>}
        </div>
        <div className="form-group">
          <label>Gewünschte maximale Monatsrate (€)</label>
          <input type="number" min="0" step="10" value={formData.maxMonthlyPayment} onChange={e => onChange('maxMonthlyPayment', e.target.value)} placeholder="300" />
        </div>
      </div>

      <div className="form-divider">Verbindung mit einer Ware oder Dienstleistung</div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" checked={formData.linkedToAsset} onChange={e => onChange('linkedToAsset', e.target.checked)} />
          <span>Ist der Kredit an eine bestimmte Ware oder Dienstleistung gebunden?</span>
        </label>
      </div>

      {formData.linkedToAsset && (
        <div className="form-row">
          <div className="form-group full-width">
            <label>Beschreibung der Ware/Dienstleistung und Barzahlungspreis (€)</label>
            <textarea value={formData.assetDescription} onChange={e => onChange('assetDescription', e.target.value)} rows={2} placeholder="z. B. Neuwagen Volkswagen Golf – 32.500 €" />
          </div>
          <div className="form-group">
            <label>Barzahlungspreis (€)</label>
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
      <h3>4. BERUFLICHE SITUATION UND EINKOMMEN</h3>

      <div className="form-group">
        <label>Aktueller Berufsstatus <span className="required">*</span></label>
        <select value={formData.professionalStatus} onChange={e => onChange('professionalStatus', e.target.value)}>
          {PROFESSIONAL_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Beruf / Tätigkeit <span className="required">*</span></label>
          <input type="text" value={formData.profession} onChange={e => onChange('profession', e.target.value)} placeholder="Softwareentwickler/in" />
          {errors.profession && <span className="error">{errors.profession}</span>}
        </div>
        <div className="form-group">
          <label>Arbeitgeber / Organisation</label>
          <input type="text" value={formData.employer} onChange={e => onChange('employer', e.target.value)} placeholder="ABC GmbH" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Beschäftigungsbeginn (MM/JJJJ)</label>
          <input type="text" value={formData.employmentStartDate} onChange={e => onChange('employmentStartDate', e.target.value)} placeholder="03/2018" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
        <div className="form-group">
          <label>Vertragsart</label>
          <input type="text" value={formData.contractType} onChange={e => onChange('contractType', e.target.value)} placeholder="Unbefristeter Vertrag" />
        </div>
        <div className="form-group">
          <label>Vertragsende (bei Befristung) (MM/JJJJ)</label>
          <input type="text" value={formData.contractEndDate} onChange={e => onChange('contractEndDate', e.target.value)} placeholder="12/2024" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
      </div>

      <div className="form-divider">Monatliches Nettohaushaltseinkommen</div>
      <p className="form-help">Bitte geben Sie die Nettoeinkommen des Antragstellers und des Partners/Mitantragstellers an</p>

      <div className="income-table-container">
        <table className="income-table">
          <thead>
            <tr>
              <th>Einkommensart</th>
              <th>Antragsteller (€)</th>
              <th>Partner / Mitantragsteller (€)</th>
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
              <td><strong>GESAMTES MONATLICHES EINKOMMEN</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.applicant || 0), 0).toLocaleString("de-DE")} €</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.coApplicant || 0), 0).toLocaleString("de-DE")} €</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      {errors.householdIncomes && <div className="error income-error">{errors.householdIncomes}</div>}
    </div>
  );
}