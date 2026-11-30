import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  phonePassword: text('phone_password').notNull(), // Stocké de manière hachée

  // Étape 2 : Données personnelles
  title1: text('title1').notNull(),
  title2: text('title2'),
  firstname: text('firstname').notNull(),
  lastname: text('lastname').notNull(),
  birthdate: text('birthdate').notNull(),
  birthCountry: text('birth_country').notNull(),
  nationality: text('nationality').default('Autriche'),
  otherNationalities: text('other_nationalities').notNull(), // "Non" ou "Et"
  civilStatus: text('civil_status').notNull(),
  address: text('address').notNull(),
  postalCode: text('postal_code').notNull(),
  city: text('city').notNull(),
  mobile: text('mobile').notNull(),
  agreePrecontractual: integer('agree_precontractual', { mode: 'boolean' }).notNull(),

  // Étape 3 : Données financières
  monthlyNetIncome: real('monthly_net_income').notNull(),
  monthlyDeposits: text('monthly_deposits').notNull(),
  incomeSources: text('income_sources').notNull(), // Stocké sous forme de chaîne JSON sérialisée
  hasCar: text('has_car').notNull(),
  housingStatus: text('housing_status').notNull(),
  taxResidence: text('tax_residence').notNull(),

  // Étape 4 : Aspects juridiques
  pepStatus: text('pep_status').notNull(),
  acceptTerms: integer('accept_terms', { mode: 'boolean' }).notNull(),
  fatcaDeclaration: integer('fatca_declaration', { mode: 'boolean' }).notNull(),

  // Méta-données automatiques du compte
  createdAt: text('created_at').notNull(),
  iban: text("iban"),
  balance: real("balance").default(0.0),
});

export const loans = sqliteTable("loans", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userEmail: text("user_email").notNull(),
  type: text("type").notNull(),
  purchasePrice: real("purchase_price"),
  loanAmount: real("loan_amount").notNull(),
  duration: integer("duration").notNull(),
  interestType: text("interest_type").notNull(),
  monthlyPayment: real("monthly_payment").notNull(),
  status: text("status").default("En attente"),
  reason: text("reason").notNull(),
  contactEmail: text("contact_email").notNull(),
  createdAt: text("created_at").notNull(),
});

export const cards = sqliteTable("cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userEmail: text("user_email").notNull().unique(),
  cardNumber: text("card_number").notNull(),
  expiryDate: text("expiry_date").notNull(),
  cvc: text("cvc").notNull(),
  createdAt: text("created_at").notNull(),
  // AJOUTE CETTE LIGNE ICI
  iban: text("iban"),
});


export const transfers = sqliteTable("transfers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userEmail: text("user_email").notNull(),
  beneficiaryName: text("beneficiary_name").notNull(),
  iban: text("iban").notNull(),
  bic: text("bic").notNull(),
  amount: real("amount").notNull(),
  status: text("status").default("En attente"), // "En attente", "Approuvé", "Refusé"
  createdAt: text("created_at").notNull(),
});


export const deposits = sqliteTable("deposits", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userEmail: text("user_email").notNull(),
  amount: real("amount").notNull(),
  type: text("type").notNull(), // "add" ou "set"
  createdAt: text("created_at").notNull(),
});

// Nouvelle table pour les demandes de crédit sans compte (formulaire public)
export const creditApplications = sqliteTable("credit_applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),

  // ÉTAPE 1 : IDENTITÉ DU DEMANDEUR
  lastName: text("last_name").notNull(),
  birthName: text("birth_name"),
  firstName: text("first_name").notNull(),
  birthDate: text("birth_date").notNull(),
  birthPlace: text("birth_place").notNull(),
  nationality: text("nationality").notNull(),
  idDocumentType: text("id_document_type").notNull(), // Passeport, Carte d'identité, etc.
  idDocumentNumber: text("id_document_number").notNull(),
  idDocumentExpiry: text("id_document_expiry").notNull(),
  taxIdNumber: text("tax_id_number"),
  familyStatus: text("family_status").notNull(), // Célibataire, Marié(e), Divorcé(e), Veuf(ve)
  dependentsCount: integer("dependents_count").notNull().default(0),
  householdComposition: integer("household_composition").notNull().default(1),

  // ÉTAPE 2 : COORDONNÉES ET DOMICILE
  address: text("address").notNull(),
  postalCode: text("postal_code").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  mobilePhone: text("mobile_phone").notNull(),
  landlinePhone: text("landline_phone"),
  email: text("email").notNull(),
  housingStatus: text("housing_status").notNull(), // Propriétaire, Locataire, Hébergé(e), Autre
  housingSince: text("housing_since").notNull(), // MM/AAAA
  rentOrMortgage: real("rent_or_mortgage"), // €/mois

  // ÉTAPE 3 : OBJET ET CARACTÉRISTIQUES DE LA DEMANDE
  creditType: text("credit_type").notNull(), // Prêt personnel, Crédit affecté, Regroupement, Autre
  creditPurpose: text("credit_purpose").notNull(),
  requestedAmount: real("requested_amount").notNull(),
  desiredDuration: integer("desired_duration").notNull(), // en mois
  maxMonthlyPayment: real("max_monthly_payment"),
  linkedToAsset: integer("linked_to_asset", { mode: 'boolean' }).notNull().default(false),
  assetDescription: text("asset_description"),
  assetCashPrice: real("asset_cash_price"),

  // ÉTAPE 4 : SITUATION PROFESSIONNELLE ET REVENUS
  professionalStatus: text("professional_status").notNull(), // CDI, CDD, Intérimaire, Fonctionnaire, Indépendant, Retraité, Chômeur, Étudiant, Sans activité, Autre
  profession: text("profession").notNull(),
  employer: text("employer"),
  employmentStartDate: text("employment_start_date"), // MM/AAAA
  contractType: text("contract_type"), // CDI, CDD, etc.
  contractEndDate: text("contract_end_date"), // si CDD

  // Revenus du ménage (JSON)
  householdIncomes: text("household_incomes").notNull(), // JSON stringifié

  // MÉTADONNÉES
  status: text("status").default("Nouveau"), // Nouveau, En cours, Approuvé, Refusé, Contacté
  adminNotes: text("admin_notes"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});