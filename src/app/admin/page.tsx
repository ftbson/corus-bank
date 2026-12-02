"use client";

import React, { useState } from "react";

interface LoanAdminItem {
  id: number;
  userEmail: string;
  contactEmail: string;
  type: string;
  loanAmount: number;
  duration: number;
  interestType: string;
  monthlyPayment: number;
  status: string;
  reason?: string;
  createdAt: string;
}

interface UserAdminItem {
  id: number;
  email: string;
  firstname: string | null;
  lastname: string | null;
  balance: number | null;
}

interface TransferAdminItem {
  id: number;
  userEmail: string;
  beneficiaryName: string;
  iban: string;
  bic: string;
  amount: number;
  status: string;
  createdAt: string;
}

interface CreditApplicationAdminItem {
  id: number;
  firstName: string;
  lastName: string;
  birthName: string | null;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  idDocumentType: string;
  idDocumentNumber: string;
  idDocumentExpiry: string;
  taxIdNumber: string | null;
  familyStatus: string;
  dependentsCount: number;
  householdComposition: number;
  address: string;
  postalCode: string;
  city: string;
  country: string;
  email: string;
  mobilePhone: string;
  landlinePhone: string | null;
  housingStatus: string;
  housingSince: string;
  rentOrMortgage: number | null;
  creditType: string;
  creditPurpose: string;
  requestedAmount: number;
  desiredDuration: number;
  maxMonthlyPayment: number | null;
  linkedToAsset: boolean;
  assetDescription: string | null;
  assetCashPrice: number | null;
  professionalStatus: string;
  profession: string;
  employer: string | null;
  employmentStartDate: string | null;
  contractType: string | null;
  contractEndDate: string | null;
  householdIncomes: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface HouseholdIncome {
  type: string;
  applicant: string;
  coApplicant: string;
}

function isHouseholdIncome(value: unknown): value is HouseholdIncome {
  if (!value || typeof value !== "object") return false;
  const income = value as Record<string, unknown>;
  return (
    typeof income.type === "string" &&
    typeof income.applicant === "string" &&
    typeof income.coApplicant === "string"
  );
}

function parseHouseholdIncomes(value: string): HouseholdIncome[] | null {
  try {
    const incomes: unknown = JSON.parse(value);
    return Array.isArray(incomes) && incomes.every(isHouseholdIncome) ? incomes : null;
  } catch {
    return null;
  }
}

function formatApplicationValue(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Oui" : "Non";
  return String(value);
}



export default function AdminFinancePage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"loans" | "balances" | "transfers" | "creditApplications">("loans");
const [allTransfers, setAllTransfers] = useState<TransferAdminItem[]>([]);
const [updatingTransferId, setUpdatingTransferId] = useState<number | null>(null);
const [allCreditApplications, setAllCreditApplications] = useState<CreditApplicationAdminItem[]>([]);
const [updatingApplicationId, setUpdatingApplicationId] = useState<number | null>(null);

  const [allLoans, setAllLoans] = useState<LoanAdminItem[]>([]);
  const [allUsers, setAllUsers] = useState<UserAdminItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [balanceInputs, setBalanceInputs] = useState<{ [key: string]: string }>({});
  const [updatingEmail, setUpdatingEmail] = useState<string | null>(null);
  const [updatingLoanId, setUpdatingLoanId] = useState<number | null>(null);

  const fetchAdminData = async (token: string) => {
    const res = await fetch("/api/admin/finance", {
      method: "GET",
      headers: { Authorization: `Basic ${token}` },
    });

    if (!res.ok) {
      throw new Error("Identifiants de sécurité incorrects.");
    }

    const data = await res.json();
    setAllLoans(data.loans || []);
    setAllUsers(data.users || []);
    setAllTransfers(data.transfers || []);
  };

  const fetchCreditApplications = async (token: string) => {
    const res = await fetch("/api/credit-application", {
      method: "GET",
      headers: { Authorization: `Basic ${token}` },
    });

    const data: {
      applications?: CreditApplicationAdminItem[];
      error?: string;
    } = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.error || `Impossible de charger les demandes de crédit (HTTP ${res.status}).`);
    }

    setAllCreditApplications(data.applications || []);
  };

  const handleUpdateTransferStatus = async (transferId: number, newStatus: string) => {
    setUpdatingTransferId(transferId);
    const token = btoa(`${username}:${password}`);

    try {
      const res = await fetch("/api/admin/finance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${token}`,
        },
        body: JSON.stringify({
          intent: "update_transfer_status",
          transferId,
          status: newStatus,
        }),
      });

      if (res.ok) {
        await fetchAdminData(token);
      } else {
        const data = await res.json();
        alert(data.error || "Erreur lors du traitement du virement.");
      }
    } catch (err) {
      alert("Erreur réseau.");
    } finally {
      setUpdatingTransferId(null);
    }
  };
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const token = btoa(`${username}:${password}`);
    try {
      await fetchAdminData(token);
      await fetchCreditApplications(token);
      setIsAdmin(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de communication avec le serveur.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateApplicationStatus = async (applicationId: number, newStatus: string) => {
    setUpdatingApplicationId(applicationId);
    const token = btoa(`${username}:${password}`);

    try {
      const res = await fetch("/api/credit-application", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${token}`,
        },
        body: JSON.stringify({
          intent: "update_application_status",
          applicationId,
          status: newStatus,
        }),
      });

      if (res.ok) {
        await fetchCreditApplications(token);
      } else {
        const data = await res.json();
        alert(data.error || "Erreur lors de la modification du statut.");
      }
    } catch (err) {
      alert("Erreur réseau.");
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  const handleUpdateBalance = async (email: string, action: "add" | "set") => {
    const inputVal = balanceInputs[email];
    if (!inputVal || isNaN(Number(inputVal))) {
      alert("Veuillez entrer un montant numérique valide.");
      return;
    }

    setUpdatingEmail(email);
    const token = btoa(`${username}:${password}`);

    try {
      const res = await fetch("/api/admin/finance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${token}`,
        },
        body: JSON.stringify({
          intent: "update_balance",
          email,
          amount: Number(inputVal),
          action,
        }),
      });

      if (res.ok) {
        await fetchAdminData(token);
        setBalanceInputs((prev) => ({ ...prev, [email]: "" }));
      } else {
        alert("Erreur serveur lors de la mise à jour du solde.");
      }
    } catch (err) {
      alert("Erreur réseau.");
    } finally {
      setUpdatingEmail(null);
    }
  };

  const handleUpdateStatus = async (loanId: number, newStatus: string) => {
    setUpdatingLoanId(loanId);
    const token = btoa(`${username}:${password}`);

    try {
      const res = await fetch("/api/admin/finance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${token}`,
        },
        body: JSON.stringify({
          intent: "update_loan_status",
          loanId,
          status: newStatus,
        }),
      });

      if (res.ok) {
        await fetchAdminData(token);
      } else {
        alert("Erreur lors de la modification du statut.");
      }
    } catch (err) {
      alert("Erreur réseau.");
    } finally {
      setUpdatingLoanId(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="b99-admin-login-container">
        <div className="b99-admin-login-card">
          <div className="b99-admin-login-header">
            <h2>Espace d'Administration</h2>
            <p>Veuillez vous authentifier pour voir les dossiers</p>
          </div>
          <form onSubmit={handleAdminLogin} className="b99-admin-form">
            {error && <div className="b99-admin-error-box">{error}</div>}
            <div className="b99-admin-input-group">
              <label>Identifiant</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="b99-admin-input-group">
              <label>Mot de passe</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="b99-admin-btn-primary" disabled={loading}>
              {loading ? "Vérification..." : "Se connecter"}
            </button>
          </form>
          
        </div>
      </div>
    );
  }

  return (
    <div className="b99-admin-dashboard-wrapper">
      <div className="b99-admin-top-banner">
        <div className="b99-admin-title-area">
          <h2>Panneau d'Administration Général</h2>
          <p>Supervisez les requêtes de financement et gérez les portefeuilles des comptes.</p>
        </div>
        <button className="b99-admin-btn-logout" onClick={() => { setIsAdmin(false); setPassword(""); }}>
          Déconnexion
        </button>
      </div>

      <div className="b99-admin-tabs-nav">
        <button
          className={`b99-admin-tab-btn ${activeTab === "loans" ? "active" : ""}`}
          onClick={() => setActiveTab("loans")}
        >
          <i className="fa-solid fa-folder" style={{ marginRight: "8px" }}></i>
          Demandes de Prêts ({allLoans.length})
        </button>
        <button
          className={`b99-admin-tab-btn ${activeTab === "balances" ? "active" : ""}`}
          onClick={() => setActiveTab("balances")}
        >
          <i className="fa-solid fa-credit-card" style={{ marginRight: "8px" }}></i>
          Solde des Utilisateurs ({allUsers.length})
        </button>
        <button
          className={`b99-admin-tab-btn ${activeTab === "transfers" ? "active" : ""}`}
          onClick={() => setActiveTab("transfers")}
        >
          <i className="fa-solid fa-arrow-right-arrow-left" style={{ marginRight: "8px" }}></i>
          Demandes de Virements ({allTransfers.length})
        </button>
        <button
          className={`b99-admin-tab-btn ${activeTab === "creditApplications" ? "active" : ""}`}
          onClick={() => setActiveTab("creditApplications")}
        >
          <i className="fa-solid fa-file-lines" style={{ marginRight: "8px" }}></i>
          Demandes de Crédit ({allCreditApplications.length})
        </button>
      </div>

      <div className="b99-admin-content-card">
        {activeTab === "loans" ? (
          <>
            <div className="b99-admin-card-header">Tous les dossiers clients reçus</div>
            <div className="b99-admin-card-body">
              {allLoans.length === 0 ? (
                <p className="b99-admin-empty-state">Aucun dossier en base de données.</p>
              ) : (
                <div className="b99-admin-loans-list">
                  {allLoans.map((loan) => (
                    <div key={loan.id} className="b99-admin-loan-row">
                      <div className="b99-admin-loan-main-info">
                        <div className="b99-admin-badge-row">
                          <span className="b99-admin-id-badge">ID: {loan.id}</span>
                          <strong className="b99-admin-loan-type">
                            {loan.type === "Achat" ? (<> <i className="fa-solid fa-house" style={{ marginRight: "6px" }}></i> Achat Immobilier </>) : (<> <i className="fa-solid fa-arrows-rotate" style={{ marginRight: "6px" }}></i> Restructuration </>)}
                          </strong>
                        </div>
                        <div className="b99-admin-emails-container" style={{ margin: "8px 0", display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div className="b99-admin-client-email" style={{ fontSize: "14px", color: "#555" }}>
                            Compte client : <span style={{ fontWeight: "600", color: "#111" }}>{loan.userEmail}</span>
                          </div>
                          <div className="b99-admin-contact-email" style={{ fontSize: "14px", color: "#555" }}>
                            Email procédure : <span style={{ fontWeight: "600", color: "#0056b3", background: "#eef5fc", padding: "2px 6px", borderRadius: "4px" }}>{loan.contactEmail || "Non communiqué"}</span>
                          </div>
                        </div>
                        {loan.reason && (
                          <div className="b99-admin-reason-bubble" style={{ marginTop: "10px" }}>
                            <strong>Raison :</strong> {loan.reason}
                          </div>
                        )}
                        <div className="b99-admin-timestamp" style={{ marginTop: "8px" }}>
                          Soumis le {new Date(loan.createdAt).toLocaleString("fr-FR")}
                        </div>
                      </div>
                      <div className="b99-admin-loan-metrics">
                        <div className="b99-admin-amount">{loan.loanAmount.toLocaleString("fr-FR")} €</div>
                        <div className="b99-admin-details">
                          {loan.duration} ans — {loan.monthlyPayment.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €/mois
                        </div>
                        
                        {/* SÉLECTEUR DE STATUT INTERACTIF */}
                        <div className="b99-admin-status-select-container">
                          <select
                            value={loan.status}
                            onChange={(e) => handleUpdateStatus(loan.id, e.target.value)}
                            disabled={updatingLoanId === loan.id}
                            className={`b99-admin-status-select status-${loan.status.toLowerCase()}`}
                          >
                            <option value="En cours"><i className="fa-solid fa-gear" style={{ marginRight: "6px" }}></i>En cours</option>
                            <option value="Approuvé"><i className="fa-solid fa-circle-check" style={{ marginRight: "6px" }}></i>Approuvé</option>
                            <option value="Refusé"><i className="fa-solid fa-circle-xmark" style={{ marginRight: "6px" }}></i>Refusé</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="b99-admin-card-header">Ajustement du solde des portefeuilles clients</div>
            <div className="b99-admin-card-body">
              {allUsers.length === 0 ? (
                <p className="b99-admin-empty-state">Aucun utilisateur inscrit.</p>
              ) : (
                <div className="b99-admin-users-list">
                  {allUsers.map((u) => (
                    <div key={u.id} className="b99-admin-user-row">
                      <div className="b99-admin-user-identity">
                        <strong style={{ fontSize: "16px", color: "#111" }}>
                          {u.firstname || u.lastname ? `${u.firstname || ""} ${u.lastname || ""}` : "Client Sans Nom"}
                        </strong>
                        <div style={{ fontSize: "13px", color: "#666", marginTop: "2px" }}>{u.email}</div>
                        <div className="b99-admin-current-balance-badge">
                          Solde actuel : <span>{(u.balance || 0).toLocaleString("fr-FR")} €</span>
                        </div>
                      </div>

                      <div className="b99-admin-balance-actions-form">
                        <input 
                          type="number" 
                          placeholder="Montant (€)"
                          className="b99-admin-balance-input"
                          value={balanceInputs[u.email] || ""}
                          onChange={(e) => setBalanceInputs({ ...balanceInputs, [u.email]: e.target.value })}
                          disabled={updatingEmail === u.email}
                        />
                        <button
                          onClick={() => handleUpdateBalance(u.email, "add")}
                          className="b99-admin-btn-action-balance add-btn"
                          disabled={updatingEmail === u.email}
                        >
                          <i className="fa-solid fa-plus" style={{ marginRight: "6px" }}></i>Ajouter
                        </button>
                        <button
                          onClick={() => handleUpdateBalance(u.email, "set")}
                          className="b99-admin-btn-action-balance set-btn"
                          disabled={updatingEmail === u.email}
                        >
                          <i className="fa-solid fa-pen" style={{ marginRight: "6px" }}></i>Fixer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === "transfers" && (
          <>
            <div className="b99-admin-card-header">Ordres de virements SEPA émis par les clients</div>
            <div className="b99-admin-card-body">
              {allTransfers.length === 0 ? (
                <p className="b99-admin-empty-state">Aucun ordre de transfert en attente.</p>
              ) : (
                <div className="b99-admin-loans-list">
                  {allTransfers.map((t) => (
                    <div key={t.id} className="b99-admin-loan-row" style={{ borderLeft: t.status === "Approuvé" ? "4px solid green" : t.status === "Refusé" ? "4px solid red" : "4px solid orange" }}>
                      <div className="b99-admin-loan-main-info">
                        <div>
                          <span className="b99-admin-id-badge">TRID: {t.id}</span>
                          <strong> Pour : {t.beneficiaryName}</strong>
                        </div>
                        <div style={{ fontSize: "14px", margin: "6px 0", color: "#444" }}>
                          Émis par : <b>{t.userEmail}</b> <br />
                          IBAN : <code style={{ background: "#eee", padding: "2px 4px" }}>{t.iban}</code> | BIC: <code>{t.bic}</code>
                        </div>
                        <div className="b99-admin-timestamp">Le {new Date(t.createdAt).toLocaleString("fr-FR")}</div>
                      </div>
                      <div className="b99-admin-loan-metrics">
                        <div className="b99-admin-amount" style={{ color: "#d32f2f" }}>-{t.amount.toLocaleString("fr-FR")} €</div>
                        <div style={{ marginTop: "10px" }}>
                          <select
                            value={t.status}
                            onChange={(e) => handleUpdateTransferStatus(t.id, e.target.value)}
                            disabled={updatingTransferId === t.id || t.status !== "En attente"}
                            className={`b99-admin-status-select status-${t.status.toLowerCase()}`}
                          >
                            <option value="En attente"><i className="fa-solid fa-hourglass-half" style={{ marginRight: "6px" }}></i>En attente</option>
                            <option value="Approuvé"><i className="fa-solid fa-circle-check" style={{ marginRight: "6px" }}></i>Autoriser (Déduire solde)</option>
                            <option value="Refusé"><i className="fa-solid fa-circle-xmark" style={{ marginRight: "6px" }}></i>Refuser</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === "creditApplications" && (
          <>
            <div className="b99-admin-card-header">Demandes de crédit à la consommation (formulaire public)</div>
            <div className="b99-admin-card-body">
              {allCreditApplications.length === 0 ? (
                <p className="b99-admin-empty-state">Aucune demande de crédit reçue.</p>
              ) : (
                <div className="b99-admin-loans-list">
                  {allCreditApplications.map((app) => {
                    const incomes = parseHouseholdIncomes(app.householdIncomes);
                    const detail = (label: string, value: string | number | boolean | null | undefined) => (
                      <div key={label}>
                        <dt style={{ fontWeight: 600 }}>{label}</dt>
                        <dd style={{ margin: "2px 0 0", overflowWrap: "anywhere" }}>
                          {formatApplicationValue(value)}
                        </dd>
                      </div>
                    );

                    return (
                      <div
                        key={app.id}
                        className="b99-admin-loan-row"
                        style={{
                          borderLeft:
                            app.status === "Approuvé"
                              ? "4px solid green"
                              : app.status === "Refusé"
                              ? "4px solid red"
                              : app.status === "Contacté"
                              ? "4px solid blue"
                              : "4px solid orange",
                        }}
                      >
                      <div className="b99-admin-loan-main-info">
                        <div className="b99-admin-badge-row">
                          <span className="b99-admin-id-badge">ID: {app.id}</span>
                          <strong className="b99-admin-loan-type">
                            {app.firstName} {app.lastName}
                          </strong>
                        </div>
                        <div style={{ margin: "8px 0", display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div style={{ fontSize: "14px", color: "#555" }}>
                            Email :{" "}
                            <a href={`mailto:${encodeURIComponent(app.email)}`} style={{ fontWeight: 600, color: "#0056b3" }}>
                              {app.email}
                            </a>
                          </div>
                          <div style={{ fontSize: "14px", color: "#555" }}>
                            Téléphone :{" "}
                            <a href={`tel:${encodeURIComponent(app.mobilePhone)}`} style={{ fontWeight: 600 }}>
                              {app.mobilePhone}
                            </a>
                          </div>
                          {app.landlinePhone && <div>Téléphone fixe : {app.landlinePhone}</div>}
                        </div>
                        <div style={{ marginTop: "8px", fontSize: "13px", color: "#444" }}>
                          <strong>Type :</strong> {app.creditType}
                        </div>
                        <div style={{ marginTop: "4px", fontSize: "13px", color: "#444" }}>
                          <strong>But :</strong> {app.creditPurpose}
                        </div>
                        <div style={{ marginTop: "4px", fontSize: "13px", color: "#444" }}>
                          <strong>Profession :</strong> {app.profession} ({app.professionalStatus})
                        </div>
                        <div className="b99-admin-timestamp" style={{ marginTop: "8px" }}>
                          Soumis le {new Date(app.createdAt).toLocaleString("fr-FR")}
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
                          <a
                            href={`mailto:${encodeURIComponent(app.email)}?subject=${encodeURIComponent(`Votre demande de crédit CorusBank n°${app.id}`)}&body=${encodeURIComponent(`Bonjour ${app.firstName},\n\nNous revenons vers vous concernant votre demande de crédit n°${app.id} de ${app.requestedAmount.toLocaleString("fr-FR")} €.\n\nCordialement,\nCorusBank`)}`}
                            className="b99-admin-btn-primary"
                            style={{ textDecoration: "none" }}
                          >
                            Contacter par e-mail
                          </a>
                          <a
                            href={`tel:${encodeURIComponent(app.mobilePhone)}`}
                            className="b99-admin-btn-primary"
                            style={{ textDecoration: "none" }}
                          >
                            Appeler le demandeur
                          </a>
                        </div>
                        <details style={{ marginTop: "16px" }}>
                          <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                            Voir toutes les informations du dossier
                          </summary>
                          <div style={{ display: "grid", gap: "16px", marginTop: "12px" }}>
                            <section>
                              <h4>Identité</h4>
                              <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 16px" }}>
                                {detail("Nom", app.lastName)}
                                {detail("Prénom(s)", app.firstName)}
                                {detail("Nom de naissance", app.birthName)}
                                {detail("Date de naissance", app.birthDate)}
                                {detail("Lieu de naissance", app.birthPlace)}
                                {detail("Nationalité", app.nationality)}
                                {detail("Situation familiale", app.familyStatus)}
                                {detail("Personnes à charge", app.dependentsCount)}
                                {detail("Composition du ménage", app.householdComposition)}
                                {detail("Type de pièce d'identité", app.idDocumentType)}
                                {detail("Numéro de pièce d'identité", app.idDocumentNumber)}
                                {detail("Expiration de la pièce", app.idDocumentExpiry)}
                                {detail("N° d'identification fiscale", app.taxIdNumber)}
                              </dl>
                            </section>
                            <section>
                              <h4>Coordonnées et logement</h4>
                              <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 16px" }}>
                                {detail("Adresse", app.address)}
                                {detail("Code postal", app.postalCode)}
                                {detail("Ville", app.city)}
                                {detail("Pays", app.country)}
                                {detail("E-mail", app.email)}
                                {detail("Téléphone mobile", app.mobilePhone)}
                                {detail("Téléphone fixe", app.landlinePhone)}
                                {detail("Situation de logement", app.housingStatus)}
                                {detail("Depuis", app.housingSince)}
                                {detail("Loyer / mensualité", app.rentOrMortgage === null ? null : `${app.rentOrMortgage.toLocaleString("fr-FR")} €`)}
                              </dl>
                            </section>
                            <section>
                              <h4>Demande de crédit</h4>
                              <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 16px" }}>
                                {detail("Type de crédit", app.creditType)}
                                {detail("Objet", app.creditPurpose)}
                                {detail("Montant demandé", `${app.requestedAmount.toLocaleString("fr-FR")} €`)}
                                {detail("Durée souhaitée", `${app.desiredDuration} mois`)}
                                {detail("Mensualité maximale", app.maxMonthlyPayment === null ? null : `${app.maxMonthlyPayment.toLocaleString("fr-FR")} €`)}
                                {detail("Lié à un bien", app.linkedToAsset)}
                                {detail("Description du bien", app.assetDescription)}
                                {detail("Prix comptant du bien", app.assetCashPrice === null ? null : `${app.assetCashPrice.toLocaleString("fr-FR")} €`)}
                              </dl>
                            </section>
                            <section>
                              <h4>Situation professionnelle et revenus</h4>
                              <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 16px" }}>
                                {detail("Situation professionnelle", app.professionalStatus)}
                                {detail("Profession", app.profession)}
                                {detail("Employeur", app.employer)}
                                {detail("Début d'emploi", app.employmentStartDate)}
                                {detail("Type de contrat", app.contractType)}
                                {detail("Fin de contrat", app.contractEndDate)}
                              </dl>
                              <h5>Revenus du ménage</h5>
                              {incomes ? (
                                <div style={{ overflowX: "auto" }}>
                                  <table>
                                    <thead>
                                      <tr>
                                        <th>Type de revenu</th>
                                        <th>Demandeur</th>
                                        <th>Co-demandeur</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {incomes.map((income) => (
                                        <tr key={income.type}>
                                          <td>{income.type}</td>
                                          <td>{formatApplicationValue(income.applicant)}</td>
                                          <td>{formatApplicationValue(income.coApplicant)}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              ) : (
                                <p>Les données de revenus sont dans un format non reconnu : {app.householdIncomes}</p>
                              )}
                            </section>
                            {app.adminNotes && (
                              <section>
                                <h4>Notes administratives</h4>
                                <p>{app.adminNotes}</p>
                              </section>
                            )}
                            <section>
                              <h4>Suivi du dossier</h4>
                              <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 16px" }}>
                                {detail("Statut", app.status)}
                                {detail("Reçu le", new Date(app.createdAt).toLocaleString("fr-FR"))}
                                {detail("Mis à jour le", new Date(app.updatedAt).toLocaleString("fr-FR"))}
                              </dl>
                            </section>
                          </div>
                        </details>
                      </div>
                      <div className="b99-admin-loan-metrics">
                        <div className="b99-admin-amount">{app.requestedAmount.toLocaleString("fr-FR")} €</div>
                        <div className="b99-admin-details">
                          {app.desiredDuration} mois
                        </div>

                        <div className="b99-admin-status-select-container">
                          <select
                            value={app.status}
                            onChange={(e) => handleUpdateApplicationStatus(app.id, e.target.value)}
                            disabled={updatingApplicationId === app.id}
                            className={`b99-admin-status-select status-${app.status.toLowerCase()}`}
                          >
                            <option value="Nouveau"><i className="fa-solid fa-file-circle-plus" style={{ marginRight: "6px" }}></i>Nouveau</option>
                            <option value="En cours"><i className="fa-solid fa-gear" style={{ marginRight: "6px" }}></i>En cours</option>
                            <option value="Contacté"><i className="fa-solid fa-phone" style={{ marginRight: "6px" }}></i>Contacté</option>
                            <option value="Approuvé"><i className="fa-solid fa-circle-check" style={{ marginRight: "6px" }}></i>Approuvé</option>
                            <option value="Refusé"><i className="fa-solid fa-circle-xmark" style={{ marginRight: "6px" }}></i>Refusé</option>
                          </select>
                        </div>
                      </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}