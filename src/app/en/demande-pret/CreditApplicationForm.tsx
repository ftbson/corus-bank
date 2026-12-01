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
  "Net salary / wages",
  "Self-employment income",
  "Pensions / retirement income",
  "Benefits (unemployment, disability, etc.)",
  "Family allowances / benefits",
  "Rental / property income",
  "Alimony received",
  "Other income"
];

const FAMILY_STATUS_OPTIONS = [
  "Single",
  "Married / civil partner",
  "Divorced / separated",
  "Widowed"
];

const HOUSING_STATUS_OPTIONS = [
  "Homeowner",
  "Tenant",
  "Living rent-free",
  "Other"
];

const CREDIT_TYPE_OPTIONS = [
  "Personal loan (unsecured)",
  "Purpose-specific loan (car, home improvements…)",
  "Debt consolidation",
  "Other"
];

const PROFESSIONAL_STATUS_OPTIONS = [
  "Permanent employee",
  "Fixed-term employee",
  "Temporary worker",
  "Civil servant",
  "Self-employed / liberal profession",
  "Retired",
  "Unemployed",
  "Student",
  "Not currently working",
  "Other"
];

const ID_DOCUMENT_TYPES = [
  "National identity card",
  "Passport",
  "Residence permit",
  "Other"
];

const COUNTRIES = [
  "France",
  "Belgium",
  "Switzerland",
  "Luxembourg",
  "Germany",
  "Spain",
  "Italy",
  "Other"
];

const NATIONALITIES = [
  "French",
  "Belgian",
  "Swiss",
  "Luxembourgish",
  "German",
  "Spanish",
  "Italian",
  "Other"
];

const initialFormData: FormData = {
  lastName: "", birthName: "", firstName: "", birthDate: "", birthPlace: "",
  nationality: "French", idDocumentType: "National identity card", idDocumentNumber: "", idDocumentExpiry: "",
  taxIdNumber: "", familyStatus: "Single", dependentsCount: "0", householdComposition: "1",
  address: "", postalCode: "", city: "", country: "France", mobilePhone: "", landlinePhone: "", email: "",
  housingStatus: "Tenant", housingSince: "", rentOrMortgage: "",
  creditType: "Personal loan (unsecured)", creditPurpose: "", requestedAmount: "", desiredDuration: "", maxMonthlyPayment: "",
  linkedToAsset: false, assetDescription: "", assetCashPrice: "",
  professionalStatus: "Permanent employee", profession: "", employer: "", employmentStartDate: "", contractType: "", contractEndDate: "",
  householdIncomes: INCOME_TYPES.map(t => ({ type: t, applicant: "", coApplicant: "" }))
};

const steps = [
  { id: 1, title: "Applicant identity", subtitle: "Personal details and identity document" },
  { id: 2, title: "Contact details \u0026 address", subtitle: "Address, contact details and housing situation" },
  { id: 3, title: "Loan purpose", subtitle: "Type, amount, term and details" },
  { id: 4, title: "Employment situation", subtitle: "Employment, income and household expenses" }
];

export default function CreditApplicationForm() {
  const homePath = "/en";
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
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      if (!formData.birthDate) newErrors.birthDate = "Date of birth is required";
      if (!formData.birthPlace.trim()) newErrors.birthPlace = "Place of birth is required";
      if (!formData.nationality.trim()) newErrors.nationality = "Nationality is required";
      if (!formData.idDocumentType.trim()) newErrors.idDocumentType = "Document type is required";
      if (!formData.idDocumentNumber.trim()) newErrors.idDocumentNumber = "Document number is required";
      if (!formData.idDocumentExpiry) newErrors.idDocumentExpiry = "Expiry date is required";
      if (!formData.familyStatus) newErrors.familyStatus = "Marital status is required";
      if (formData.dependentsCount === "" || isNaN(Number(formData.dependentsCount))) newErrors.dependentsCount = "Number of dependants is required";
      if (formData.householdComposition === "" || isNaN(Number(formData.householdComposition))) newErrors.householdComposition = "Household size is required";
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = "Full address is required";
      if (!formData.postalCode.trim()) newErrors.postalCode = "Postcode is required";
      if (!formData.city.trim()) newErrors.city = "Town or city is required";
      if (!formData.country.trim()) newErrors.country = "Country is required";
      if (!formData.mobilePhone.trim()) newErrors.mobilePhone = "Mobile phone number is required";
      if (!formData.email.trim()) newErrors.email = "Email address is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email address";
      if (!formData.housingStatus) newErrors.housingStatus = "Housing status is required";
      if (!formData.housingSince) newErrors.housingSince = "Move-in date is required";
    }

    if (step === 3) {
      if (!formData.creditType) newErrors.creditType = "Loan type is required";
      if (!formData.creditPurpose.trim()) newErrors.creditPurpose = "Please specify the purpose of the loan";
      if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) newErrors.requestedAmount = "Please enter a valid amount";
      if (!formData.desiredDuration || Number(formData.desiredDuration) <= 0) newErrors.desiredDuration = "Please enter a valid term";
    }

    if (step === 4) {
      if (!formData.professionalStatus) newErrors.professionalStatus = "Employment status is required";
      if (!formData.profession.trim()) newErrors.profession = "Occupation is required";
      const hasIncome = formData.householdIncomes.some(i => Number(i.applicant) > 0 || Number(i.coApplicant) > 0);
      if (!hasIncome) newErrors.householdIncomes = "Enter at least one source of income";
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
        setSubmitError(typeof data.error === "string" ? data.error : "Unable to submit your application. Please try again.");
        return;
      }

      if (typeof data.applicationId !== "string") throw new Error("Application reference missing");
      setApplicationReference(`CR-${data.applicationId}`);
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Connection error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="credit-form-success">
        <div className="success-icon"><i className="fa-solid fa-circle-check"></i></div>
        <h2>Your application has been submitted successfully!</h2>
        <p>We have received your loan application. One of our advisers will contact you by email within 48 hours to review it.</p>
        <p className="reference">Your application reference: <strong>{applicationReference}</strong></p>
        <button className="btn-primary" onClick={() => router.push(homePath)}>
          Back to home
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

      <form lang="en" className="credit-form" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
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
              ← Previous step
            </button>
          )}
          {currentStep < 4 && (
            <button type="button" className="btn-primary" onClick={nextStep}>
              Next step →
            </button>
          )}
          {currentStep === 4 && (
            <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit my application"}
            </button>
          )}
        </div>

        {submitError && <div className="form-error">{submitError}</div>}

        {/* Legal Notice */}
        <div className="legal-notice">
          <p><strong>Important:</strong> Taking out a loan is a commitment and it must be repaid. Check that you can afford the repayments before proceeding.</p>
          <p>The lender must assess your creditworthiness before granting a loan. This form is not a loan offer.</p>
          <p>Compliant with Directive (EU) 2023/2225 and Regulation (EU) 2016/679 (GDPR).</p>
        </div>
      </form>
    </div>
  );
}

// === STEP COMPONENTS ===

function Step1Identity({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>1. APPLICANT IDENTITY (main borrower)</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Last name <span className="required">*</span></label>
          <input type="text" value={formData.lastName} onChange={e => onChange('lastName', e.target.value)} placeholder="Smith" />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>
        <div className="form-group">
          <label>Birth name (if different)</label>
          <input type="text" value={formData.birthName} onChange={e => onChange('birthName', e.target.value)} placeholder="Taylor" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>First name(s) <span className="required">*</span></label>
          <input type="text" value={formData.firstName} onChange={e => onChange('firstName', e.target.value)} placeholder="John Michael" />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date of birth <span className="required">*</span></label>
          <input type="date" value={formData.birthDate} onChange={e => onChange('birthDate', e.target.value)} max={new Date().toISOString().split('T')[0]} />
          {errors.birthDate && <span className="error">{errors.birthDate}</span>}
        </div>
        <div className="form-group">
          <label>Place of birth <span className="required">*</span></label>
          <input type="text" value={formData.birthPlace} onChange={e => onChange('birthPlace', e.target.value)} placeholder="London, United Kingdom" />
          {errors.birthPlace && <span className="error">{errors.birthPlace}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Nationality <span className="required">*</span></label>
          <select value={formData.nationality} onChange={e => onChange('nationality', e.target.value)}>
            {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="form-divider">Identity document</div>

      <div className="form-row">
        <div className="form-group">
          <label>Document type <span className="required">*</span></label>
          <select value={formData.idDocumentType} onChange={e => onChange('idDocumentType', e.target.value)}>
            {ID_DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Number <span className="required">*</span></label>
          <input type="text" value={formData.idDocumentNumber} onChange={e => onChange('idDocumentNumber', e.target.value)} placeholder="12AB34567" />
          {errors.idDocumentNumber && <span className="error">{errors.idDocumentNumber}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Expiry date <span className="required">*</span></label>
          <input type="date" value={formData.idDocumentExpiry} onChange={e => onChange('idDocumentExpiry', e.target.value)} min={new Date().toISOString().split('T')[0]} />
          {errors.idDocumentExpiry && <span className="error">{errors.idDocumentExpiry}</span>}
        </div>
        <div className="form-group">
          <label>Tax identification number</label>
          <input type="text" value={formData.taxIdNumber} onChange={e => onChange('taxIdNumber', e.target.value)} placeholder="As applicable in your country" />
        </div>
      </div>

      <div className="form-divider">Marital status</div>

      <div className="form-row">
        <div className="form-group">
          <label>Marital status <span className="required">*</span></label>
          <select value={formData.familyStatus} onChange={e => onChange('familyStatus', e.target.value)}>
            {FAMILY_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Number of dependants <span className="required">*</span></label>
          <input type="number" min="0" value={formData.dependentsCount} onChange={e => onChange('dependentsCount', e.target.value)} />
          {errors.dependentsCount && <span className="error">{errors.dependentsCount}</span>}
        </div>
        <div className="form-group">
          <label>Household size <span className="required">*</span></label>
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
      <h3>2. CONTACT DETAILS AND ADDRESS</h3>

      <div className="form-group full-width">
        <label>Full address <span className="required">*</span></label>
        <input type="text" value={formData.address} onChange={e => onChange('address', e.target.value)} placeholder="Street, house number, address line" />
        {errors.address && <span className="error">{errors.address}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Postcode <span className="required">*</span></label>
          <input type="text" value={formData.postalCode} onChange={e => onChange('postalCode', e.target.value)} placeholder="SW1A 1AA" />
          {errors.postalCode && <span className="error">{errors.postalCode}</span>}
        </div>
        <div className="form-group">
          <label>Town / city <span className="required">*</span></label>
          <input type="text" value={formData.city} onChange={e => onChange('city', e.target.value)} placeholder="London" />
          {errors.city && <span className="error">{errors.city}</span>}
        </div>
        <div className="form-group">
          <label>Country <span className="required">*</span></label>
          <select value={formData.country} onChange={e => onChange('country', e.target.value)}>
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Mobile phone <span className="required">*</span></label>
          <input type="tel" value={formData.mobilePhone} onChange={e => onChange('mobilePhone', e.target.value)} placeholder="+44 7700 900000" />
          {errors.mobilePhone && <span className="error">{errors.mobilePhone}</span>}
        </div>
        <div className="form-group">
          <label>Landline phone</label>
          <input type="tel" value={formData.landlinePhone} onChange={e => onChange('landlinePhone', e.target.value)} placeholder="+44 20 7946 0000" />
        </div>
      </div>

      <div className="form-group full-width">
        <label>Email address <span className="required">*</span></label>
        <input type="email" value={formData.email} onChange={e => onChange('email', e.target.value)} placeholder="name@example.com" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-divider">Housing situation</div>

      <div className="form-row">
        <div className="form-group">
          <label>Housing status <span className="required">*</span></label>
          <select value={formData.housingStatus} onChange={e => onChange('housingStatus', e.target.value)}>
            {HOUSING_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Since (MM/YYYY) <span className="required">*</span></label>
          <input type="text" value={formData.housingSince} onChange={e => onChange('housingSince', e.target.value)} placeholder="01/2020" pattern="(0[1-9]|1[0-2])/\d{4}" />
          {errors.housingSince && <span className="error">{errors.housingSince}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Rent / mortgage payment (€/month)</label>
        <input type="number" min="0" step="0.01" value={formData.rentOrMortgage} onChange={e => onChange('rentOrMortgage', e.target.value)} placeholder="850" />
      </div>
    </div>
  );
}

function Step3Credit({ formData, errors, onChange }: { formData: FormData; errors: Record<string, string>; onChange: (field: string, value: string | boolean) => void }) {
  return (
    <div>
      <h3>3. LOAN PURPOSE AND DETAILS</h3>

      <div className="form-group">
        <label>Preferred loan type <span className="required">*</span></label>
        <select value={formData.creditType} onChange={e => onChange('creditType', e.target.value)}>
          {CREDIT_TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group full-width">
        <label>Specific purpose of the loan <span className="required">*</span></label>
        <textarea value={formData.creditPurpose} onChange={e => onChange('creditPurpose', e.target.value)} rows={3} placeholder="e.g. car purchase, home improvements, expenses, wedding…" />
        {errors.creditPurpose && <span className="error">{errors.creditPurpose}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Total loan amount requested <span className="required">*</span> (€)</label>
          <input type="number" min="100" step="100" value={formData.requestedAmount} onChange={e => onChange('requestedAmount', e.target.value)} placeholder="15000" />
          {errors.requestedAmount && <span className="error">{errors.requestedAmount}</span>}
        </div>
        <div className="form-group">
          <label>Preferred term <span className="required">*</span> (months)</label>
          <input type="number" min="6" max="360" value={formData.desiredDuration} onChange={e => onChange('desiredDuration', e.target.value)} placeholder="60" />
          {errors.desiredDuration && <span className="error">{errors.desiredDuration}</span>}
        </div>
        <div className="form-group">
          <label>Maximum monthly repayment (€)</label>
          <input type="number" min="0" step="10" value={formData.maxMonthlyPayment} onChange={e => onChange('maxMonthlyPayment', e.target.value)} placeholder="300" />
        </div>
      </div>

      <div className="form-divider">Linked to a specific good or service</div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" checked={formData.linkedToAsset} onChange={e => onChange('linkedToAsset', e.target.checked)} />
          <span>Is the loan linked to a specific good or service?</span>
        </label>
      </div>

      {formData.linkedToAsset && (
        <div className="form-row">
          <div className="form-group full-width">
            <label>Description of the good/service and cash price (€)</label>
            <textarea value={formData.assetDescription} onChange={e => onChange('assetDescription', e.target.value)} rows={2} placeholder="e.g. new Ford Focus - €32,500" />
          </div>
          <div className="form-group">
            <label>Cash price (€)</label>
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
      <h3>4. EMPLOYMENT AND INCOME</h3>

      <div className="form-group">
        <label>Current employment status <span className="required">*</span></label>
        <select value={formData.professionalStatus} onChange={e => onChange('professionalStatus', e.target.value)}>
          {PROFESSIONAL_STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Occupation / job title <span className="required">*</span></label>
          <input type="text" value={formData.profession} onChange={e => onChange('profession', e.target.value)} placeholder="Software engineer" />
          {errors.profession && <span className="error">{errors.profession}</span>}
        </div>
        <div className="form-group">
          <label>Employer / organisation</label>
          <input type="text" value={formData.employer} onChange={e => onChange('employer', e.target.value)} placeholder="ABC Ltd" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Employment start date (MM/YYYY)</label>
          <input type="text" value={formData.employmentStartDate} onChange={e => onChange('employmentStartDate', e.target.value)} placeholder="03/2018" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
        <div className="form-group">
          <label>Contract type</label>
          <input type="text" value={formData.contractType} onChange={e => onChange('contractType', e.target.value)} placeholder="Permanent contract" />
        </div>
        <div className="form-group">
          <label>Contract end date (if fixed-term) (MM/YYYY)</label>
          <input type="text" value={formData.contractEndDate} onChange={e => onChange('contractEndDate', e.target.value)} placeholder="12/2024" pattern="(0[1-9]|1[0-2])/\d{4}" />
        </div>
      </div>

      <div className="form-divider">Net monthly household income</div>
      <p className="form-help">Enter the net amounts received by the applicant and their spouse/co-applicant</p>

      <div className="income-table-container">
        <table className="income-table">
          <thead>
            <tr>
              <th>Income type</th>
              <th>Applicant (€)</th>
              <th>Spouse / co-applicant (€)</th>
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
              <td><strong>TOTAL MONTHLY INCOME</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.applicant || 0), 0).toLocaleString("en-GB")} €</strong></td>
              <td><strong>{formData.householdIncomes.reduce((sum, i) => sum + Number(i.coApplicant || 0), 0).toLocaleString("en-GB")} €</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      {errors.householdIncomes && <div className="error income-error">{errors.householdIncomes}</div>}
    </div>
  );
}