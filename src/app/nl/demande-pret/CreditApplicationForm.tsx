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
  "Netto salaris / loon",
  "Inkomen uit zelfstandige activiteit",
  "Pensioenen / AOW",
  "Uitkeringen (werkloosheid, handicap, enz.)",
  "Kinderbijslag / toeslagen",
  "Huurinkomsten / inkomsten uit onroerend goed",
  "Ontvangen alimentatie",
  "Overige inkomsten"
];

const FAMILY_STATUS_OPTIONS = [
  "Alleenstaand",
  "Getrouwd / geregistreerd partner",
  "Gescheiden / uit elkaar",
  "Weduwe / weduwnaar"
];

const HOUSING_STATUS_OPTIONS = [
  "Eigenaar",
  "Huurder",
  "Kosteloos inwonend",
  "Anders"
];

const CREDIT_TYPE_OPTIONS = [
  "Persoonlijke lening (vrij besteedbaar)",
  "Doelgebonden krediet (auto, verbouwing…)",
  "Samenvoegen van kredieten",
  "Anders"
];

const PROFESSIONAL_STATUS_OPTIONS = [
  "Werknemer met vast contract",
  "Werknemer met tijdelijk contract",
  "Uitzendkracht",
  "Ambtenaar",
  "Zelfstandig / vrij beroep",
  "Gepensioneerd",
  "Werkloos",
  "Student",
  "Momenteel niet werkzaam",
  "Anders"
];

const ID_DOCUMENT_TYPES = [
  "Nationale identiteitskaart",
  "Paspoort",
  "Verblijfsvergunning",
  "Anders"
];

const COUNTRIES = [
  "Frankrijk",
  "België",
  "Zwitserland",
  "Luxemburg",
  "Duitsland",
  "Spanje",
  "Italië",
  "Anders"
];

const NATIONALITIES = [
  "Frans",
  "Belgisch",
  "Zwitsers",
  "Luxemburgs",
  "Duits",
  "Spaans",
  "Italiaans",
  "Anders"
];

const initialFormData: FormData = {
  lastName: "", birthName: "", firstName: "", birthDate: "", birthPlace: "",
  nationality: "Frans", idDocumentType: "Nationale identiteitskaart", idDocumentNumber: "", idDocumentExpiry: "",
  taxIdNumber: "", familyStatus: "Alleenstaand", dependentsCount: "0", householdComposition: "1",
  address: "", postalCode: "", city: "", country: "Frankrijk", mobilePhone: "", landlinePhone: "", email: "",
  housingStatus: "Huurder", housingSince: "", rentOrMortgage: "",
  creditType: "Persoonlijke lening (vrij besteedbaar)", creditPurpose: "", requestedAmount: "", desiredDuration: "", maxMonthlyPayment: "",
  linkedToAsset: false, assetDescription: "", assetCashPrice: "",
  professionalStatus: "Werknemer met vast contract", profession: "", employer: "", employmentStartDate: "", contractType: "", contractEndDate: "",
  householdIncomes: INCOME_TYPES.map(t => ({ type: t, applicant: "", coApplicant: "" }))
};

const steps = [
  { id: 1, title: "Identiteit van de aanvrager", subtitle: "Persoonlijke gegevens en identiteitsbewijs" },
  { id: 2, title: "Contactgegevens \u0026 adres", subtitle: "Adres, contactgegevens en woonsituatie" },
  { id: 3, title: "Doel van de lening", subtitle: "Type, bedrag, looptijd en kenmerken" },
  { id: 4, title: "Werksituatie", subtitle: "Werk, inkomsten en huishoudelijke lasten" }
];

export default function CreditApplicationForm() {
  const homePath = "/nl";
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
      if (!formData.lastName.trim()) newErrors.lastName = "Achternaam is verplicht";
      if (!formData.firstName.trim()) newErrors.firstName = "Voornaam is verplicht";
      if (!formData.birthDate) newErrors.birthDate = "Geboortedatum is verplicht";
      if (!formData.birthPlace.trim()) newErrors.birthPlace = "Geboorteplaats is verplicht";
      if (!formData.nationality.trim()) newErrors.nationality = "Nationaliteit is verplicht";
      if (!formData.idDocumentType.trim()) newErrors.idDocumentType = "Type identiteitsbewijs is verplicht";
      if (!formData.idDocumentNumber.trim()) newErrors.idDocumentNumber = "Nummer identiteitsbewijs is verplicht";
      if (!formData.idDocumentExpiry) newErrors.idDocumentExpiry = "Vervaldatum is verplicht";
      if (!formData.familyStatus) newErrors.familyStatus = "Burgerlijke staat is verplicht";
      if (formData.dependentsCount === "" || isNaN(Number(formData.dependentsCount))) newErrors.dependentsCount = "Aantal personen ten laste is verplicht";
      if (formData.householdComposition === "" || isNaN(Number(formData.householdComposition))) newErrors.householdComposition = "Samenstelling van het huishouden is verplicht";
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = "Volledig adres is verplicht";
      if (!formData.postalCode.trim()) newErrors.postalCode = "Postcode is verplicht";
      if (!formData.city.trim()) newErrors.city = "Plaats is verplicht";
      if (!formData.country.trim()) newErrors.country = "Land is verplicht";
      if (!formData.mobilePhone.trim()) newErrors.mobilePhone = "Mobiel telefoonnummer is verplicht";
      if (!formData.email.trim()) newErrors.email = "E-mailadres is verplicht";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Vul een geldig e-mailadres in";
      if (!formData.housingStatus) newErrors.housingStatus = "Woonsituatie is verplicht";
      if (!formData.housingSince) newErrors.housingSince = "Verhuisdatum is verplicht";
    }

    if (step === 3) {
      if (!formData.creditType) newErrors.creditType = "Type lening is verplicht";
      if (!formData.creditPurpose.trim()) newErrors.creditPurpose = "Geef het doel van de lening op";
      if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) newErrors.requestedAmount = "Vul een geldig bedrag in";
      if (!formData.desiredDuration || Number(formData.desiredDuration) <= 0) newErrors.desiredDuration = "Vul een geldige looptijd in";
    }

    if (step === 4) {
      if (!formData.professionalStatus) newErrors.professionalStatus = "Werksituatie is verplicht";
      if (!formData.profession.trim()) newErrors.profession = "Beroep is verplicht";
      const hasIncome = formData.householdIncomes.some(i => Number(i.applicant) > 0 || Number(i.coApplicant) > 0);
      if (!hasIncome) newErrors.householdIncomes = "Vul ten minste één inkomstenbron in";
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
        setSubmitError(typeof data.error === "string" ? data.error : "Aanvraag verzenden is niet gelukt. Probeer het opnieuw.");
        return;
      }

      if (typeof data.applicationId !== "string") throw new Error("Aanvraagreferentie ontbreekt");
      setApplicationReference(`CR-${data.applicationId}`);
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Verbindingsfout. Probeer het opnieuw.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="credit-form-success">
        <div className="success-icon"><i className="fa-solid fa-circle-check"></i></div>
        <h2>Uw aanvraag is succesvol verzonden!</h2>
        <p>We hebben uw leningaanvraag ontvangen. Een van onze adviseurs neemt binnen 48 uur per e-mail contact met u op om uw aanvraag te beoordelen.</p>
        <p className="reference">Referentienummer van uw aanvraag: <strong>{applicationReference}</strong></p>
        <button className="btn-primary" onClick={() => router.push(homePath)}>
          Terug naar de startpagina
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

      <form lang="nl" className="credit-form" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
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
              ← Vorige stap
            </button>
          )}
          {currentStep < 4 && (
            <button type="button" className="btn-primary" onClick={nextStep}>
              Volgende stap →
            </button>
          )}
          {currentStep === 4 && (
            <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
              {isSubmitting ? "Bezig met verzenden..." : "Aanvraag verzenden"}
            </button>
          )}
        </div>

        {submitError && <div className="form-error">{submitError}</div>}

        {/* Legal Notice */}
        <div className="legal-notice">
          <p><strong>Belangrijke waarschuwing:</strong> Een lening is een verplichting en moet worden terugbetaald. Controleer vooraf of u de aflossingen kunt betalen.</p>
          <p>De kredietverstrekker moet uw kredietwaardigheid beoordelen voordat de lening wordt verstrekt. Dit formulier is geen kredietaanbod.</p>
          <p>Conform Richtlijn (EU) 2023/2225 en Verordening (EU) 2016/679 (AVG).</p>
        </div>
      </form>
    </div>
  );
}

// === STEP COMPONENTS ===

function Step1Identity({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>1. IDENTITEIT VAN DE AANVRAGER (hoofdaanvrager)</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Achternaam <span className="required">*</span></label>
          <input type="text" value={formData.lastName} onChange={e => onChange('lastName', e.target.value)} placeholder="Jansen" />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>
        <div className="form-group">
          <label>Geboortenaam (indien anders)</label>
          <input type="text" value={formData.birthName} onChange={e => onChange('birthName', e.target.value)} placeholder="De Vries" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Voornaam/voornamen <span className="required">*</span></label>
          <input type="text" value={formData.firstName} onChange={e => onChange('firstName', e.target.value)} placeholder="Jan Pieter" />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Geboortedatum <span className="required">*</span></label>
          <input type="date" value={formData.birthDate} onChange={e => onChange('birthDate', e.target.value)} max={new Date().toISOString().split('T')[0]} />
          {errors.birthDate && <span className="error">{errors.birthDate}</span>}
        </div>
        <div className="form-group">
          <label>Geboorteplaats <span className="required">*</span></label>
          <input type="text" value={formData.birthPlace} onChange={e => onChange('birthPlace', e.target.value)} placeholder="Amsterdam, Nederland" />
          {errors.birthPlace && <span className="error">{errors.birthPlace}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Nationaliteit <span className="required">*</span></label>
          <select value={formData.nationality} onChange={e => onChange('nationality', e.target.value)}>
            {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="form-divider">Identiteitsbewijs</div>

      <div className="form-row">
        <div className="form-group">
          <label>Type identiteitsbewijs <span className="required">*</span></label>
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
          <label>Vervaldatum <span className="required">*</span></label>
          <input type="date" value={formData.idDocumentExpiry} onChange={e => onChange('idDocumentExpiry', e.target.value)} min={new Date().toISOString().split('T')[0]} />
          {errors.idDocumentExpiry && <span className="error">{errors.idDocumentExpiry}</span>}
        </div>
        <div className="form-group">
          <label>Fiscaal identificatienummer</label>
          <input type="text" value={formData.taxIdNumber} onChange={e => onChange('taxIdNumber', e.target.value)} placeholder="Afhankelijk van het land" />
        </div>
      </div>

      <div className="form-divider">Burgerlijke staat</div>

      <div className="form-row">
        <div className="form-group">
          <label>Burgerlijke staat <span className="required">*</span></label>
          <select value={formData.familyStatus} onChange={e => onChange('familyStatus', e.target.value)}>
            {FAMILY_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Personen ten laste <span className="required">*</span></label>
          <input type="number" min="0" value={formData.dependentsCount} onChange={e => onChange('dependentsCount', e.target.value)} />
          {errors.dependentsCount && <span className="error">{errors.dependentsCount}</span>}
        </div>
        <div className="form-group">
          <label>Samenstelling huishouden <span className="required">*</span></label>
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
      <h3>2. CONTACTGEGEVENS EN ADRES</h3>

      <div className="form-group full-width">
        <label>Volledig adres <span className="required">*</span></label>
        <input type="text" value={formData.address} onChange={e => onChange('address', e.target.value)} placeholder="Straat, huisnummer, toevoeging" />
        {errors.address && <span className="error">{errors.address}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Postcode <span className="required">*</span></label>
          <input type="text" value={formData.postalCode} onChange={e => onChange('postalCode', e.target.value)} placeholder="1012 JS" />
          {errors.postalCode && <span className="error">{errors.postalCode}</span>}
        </div>
        <div className="form-group">
          <label>Plaats <span className="required">*</span></label>
          <input type="text" value={formData.city} onChange={e => onChange('city', e.target.value)} placeholder="Amsterdam" />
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
          <label>Mobiel telefoonnummer <span className="required">*</span></label>
          <input type="tel" value={formData.mobilePhone} onChange={e => onChange('mobilePhone', e.target.value)} placeholder="+31 6 12345678" />
          {errors.mobilePhone && <span className="error">{errors.mobilePhone}</span>}
        </div>
        <div className="form-group">
          <label>Vaste telefoon</label>
          <input type="tel" value={formData.landlinePhone} onChange={e => onChange('landlinePhone', e.target.value)} placeholder="+31 20 1234567" />
        </div>
      </div>

      <div className="form-group full-width">
        <label>E-mailadres <span className="required">*</span></label>
        <input type="email" value={formData.email} onChange={e => onChange('email', e.target.value)} placeholder="naam@voorbeeld.nl" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-divider">Woonsituatie</div>

      <div className="form-row">
        <div className="form-group">
          <label>Woonsituatie <span className="required">*</span></label>
          <select value={formData.housingStatus} onChange={e => onChange('housingStatus', e.target.value)}>
            {HOUSING_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Sinds (MM/JJJJ) <span className="required">*</span></label>
          <input type="text" value={formData.housingSince} onChange={e => onChange('housingSince', e.target.value)} placeholder="01/2020" pattern="(0[1-9]|1[0-2])/\d{4}" />
          {errors.housingSince && <span className="error">{errors.housingSince}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Huur / maandelijkse hypotheeklasten (€/maand)</label>
        <input type="number" min="0" step="0.01" value={formData.rentOrMortgage} onChange={e => onChange('rentOrMortgage', e.target.value)} placeholder="850" />
      </div>
    </div>
  );
}

function Step3Credit({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>3. DOEL EN KENMERKEN VAN DE LENINGAANVRAAG</h3>

      <div className="form-group">
        <label>Gewenst type lening <span className="required">*</span></label>
        <select value={formData.creditType} onChange={e => onChange('creditType', e.target.value)}>
          {CREDIT_TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group full-width">
        <label>Specifiek doel van de lening <span className="required">*</span></label>
        <textarea value={formData.creditPurpose} onChange={e => onChange('creditPurpose', e.target.value)} rows={3} placeholder="bijv. auto kopen, verbouwing, extra financiële ruimte, bruiloft…" />
        {errors.creditPurpose && <span className="error">{errors.creditPurpose}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Totaal aangevraagd leenbedrag <span className="required">*</span> (€)</label>
          <input type="number" min="100" step="100" value={formData.requestedAmount} onChange={e => onChange('requestedAmount', e.target.value)} placeholder="15000" />
          {errors.requestedAmount && <span className="error">{errors.requestedAmount}</span>}
        </div>
        <div className="form-group">
          <label>Gewenste looptijd <span className="required">*</span> (maanden)</label>
          <input type="number" min="6" max="360" value={formData.desiredDuration} onChange={e => onChange('desiredDuration', e.target.value)} placeholder="60" />
          {errors.desiredDuration && <span className="error">{errors.desiredDuration}</span>}
        </div>
        <div className="form-group">
          <label>Gewenste maximale maandlast (€)</label>
          <input type="number" min="0" step="10" value={formData.maxMonthlyPayment} onChange={e => onChange('maxMonthlyPayment', e.target.value)} placeholder="300" />
        </div>
      </div>

      <div className="form-divider">Koppeling aan een product of dienst</div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" checked={formData.linkedToAsset} onChange={e => onChange('linkedToAsset', e.target.checked)} />
          <span>Is de lening gekoppeld aan een specifiek product of een specifieke dienst?</span>
        </label>
      </div>

      {formData.linkedToAsset && (
        <div className="form-row">
          <div className="form-group full-width">
            <label>Beschrijving van het product/de dienst en contante prijs (€)</label>
            <textarea value={formData.assetDescription} onChange={e => onChange('assetDescription', e.target.value)} rows={2} placeholder="bijv. nieuwe Volkswagen Golf - € 32.500" />
          </div>
          <div className="form-group">
            <label>Contante prijs (€)</label>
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
      <h3>4. WERKSITUATIE EN INKOMSTEN</h3>

      <div className="form-group">
        <label>Huidige werksituatie <span className="required">*</span></label>
        <select value={formData.professionalStatus} onChange={e => onChange('professionalStatus', e.target.value)}>
          {PROFESSIONAL_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Beroep / functie <span className="required">*</span></label>
          <input type="text" value={formData.profession} onChange={e => onChange('profession', e.target.value)} placeholder="Softwareontwikkelaar" />
          {errors.profession && <span className="error">{errors.profession}</span>}
        </div>
        <div className="form-group">
          <label>Werkgever / organisatie</label>
          <input type="text" value={formData.employer} onChange={e => onChange('employer', e.target.value)} placeholder="ABC B.V." />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Startdatum dienstverband (MM/JJJJ)</label>
          <input type="text" value={formData.employmentStartDate} onChange={e => onChange('employmentStartDate', e.target.value)} placeholder="03/2018" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
        <div className="form-group">
          <label>Type contract</label>
          <input type="text" value={formData.contractType} onChange={e => onChange('contractType', e.target.value)} placeholder="Vast contract" />
        </div>
        <div className="form-group">
          <label>Einddatum contract (bij tijdelijk contract) (MM/JJJJ)</label>
          <input type="text" value={formData.contractEndDate} onChange={e => onChange('contractEndDate', e.target.value)} placeholder="12/2024" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
      </div>

      <div className="form-divider">Netto maandinkomen huishouden</div>
      <p className="form-help">Vul de netto-inkomsten in van de aanvrager en de partner/medeaanvrager</p>

      <div className="income-table-container">
        <table className="income-table">
          <thead>
            <tr>
              <th>Type inkomen</th>
              <th>Aanvrager (€)</th>
              <th>Partner / medeaanvrager (€)</th>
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
              <td><strong>TOTAAL MAANDELIJKS INKOMEN</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.applicant || 0), 0).toLocaleString("nl-NL")} €</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.coApplicant || 0), 0).toLocaleString("nl-NL")} €</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      {errors.householdIncomes && <div className="error income-error">{errors.householdIncomes}</div>}
    </div>
  );
}