import { NextResponse } from "next/server";
import { db } from "@/db";
import { creditApplications } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { normalizeCreditApplicationNumbers } from "./numeric-fields";

// Fonction de validation de l'authentification Basic Admin
function validateAdminAuth(request: Request): boolean {
  const authHeader = request.headers.get("Authorization");
  return !!(authHeader && authHeader === "Basic QWRtaW46QWRtaW4wMjA=");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Corps de requête invalide" }, { status: 400 });
    }

    // Validation des champs obligatoires
    const requiredFields = [
      'lastName', 'firstName', 'birthDate', 'birthPlace', 'nationality',
      'idDocumentType', 'idDocumentNumber', 'idDocumentExpiry',
      'familyStatus', 'dependentsCount', 'householdComposition',
      'address', 'postalCode', 'city', 'country', 'mobilePhone', 'email',
      'housingStatus', 'housingSince',
      'creditType', 'creditPurpose', 'requestedAmount', 'desiredDuration',
      'linkedToAsset',
      'professionalStatus', 'profession', 'householdIncomes'
    ];

    for (const field of requiredFields) {
      if (!body[field] && body[field] !== 0 && body[field] !== false) {
        return NextResponse.json(
          { error: `Champ obligatoire manquant: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof body.email !== "string" || !emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Format d'email invalide" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.householdIncomes)) {
      return NextResponse.json(
        { error: "Les revenus du ménage sont invalides" },
        { status: 400 }
      );
    }

    if (typeof body.linkedToAsset !== "boolean") {
      return NextResponse.json(
        { error: "La déclaration relative au bien est invalide" },
        { status: 400 }
      );
    }

    const numericResult = normalizeCreditApplicationNumbers(body);
    if (!numericResult.success) {
      return NextResponse.json({ error: numericResult.error }, { status: 400 });
    }
    const numericFields = numericResult.fields;

    const now = new Date().toISOString();

    const result = await db.insert(creditApplications).values({
      // Identité
      lastName: body.lastName,
      birthName: body.birthName || null,
      firstName: body.firstName,
      birthDate: body.birthDate,
      birthPlace: body.birthPlace,
      nationality: body.nationality,
      idDocumentType: body.idDocumentType,
      idDocumentNumber: body.idDocumentNumber,
      idDocumentExpiry: body.idDocumentExpiry,
      taxIdNumber: body.taxIdNumber || null,
      familyStatus: body.familyStatus,
      dependentsCount: numericFields.dependentsCount,
      householdComposition: numericFields.householdComposition,

      // Coordonnées
      address: body.address,
      postalCode: body.postalCode,
      city: body.city,
      country: body.country,
      mobilePhone: body.mobilePhone,
      landlinePhone: body.landlinePhone || null,
      email: body.email,
      housingStatus: body.housingStatus,
      housingSince: body.housingSince,
      rentOrMortgage: numericFields.rentOrMortgage,

      // Objet du crédit
      creditType: body.creditType,
      creditPurpose: body.creditPurpose,
      requestedAmount: numericFields.requestedAmount,
      desiredDuration: numericFields.desiredDuration,
      maxMonthlyPayment: numericFields.maxMonthlyPayment,
      linkedToAsset: body.linkedToAsset,
      assetDescription: body.assetDescription || null,
      assetCashPrice: numericFields.assetCashPrice,

      // Situation pro
      professionalStatus: body.professionalStatus,
      profession: body.profession,
      employer: body.employer || null,
      employmentStartDate: body.employmentStartDate || null,
      contractType: body.contractType || null,
      contractEndDate: body.contractEndDate || null,
      householdIncomes: JSON.stringify(body.householdIncomes),

      // Métadonnées
      status: "Nouveau",
      adminNotes: null,
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json({
      success: true,
      message: "Votre demande de crédit a été envoyée avec succès. Un conseiller vous contactera sous 48h.",
      applicationId: String(result.lastInsertRowid)
    });

  } catch (error) {
    console.error("Erreur soumission demande crédit:", error);
    return NextResponse.json(
      { error: "Erreur serveur lors de l'envoi de la demande" },
      { status: 500 }
    );
  }
}

// GET pour l'admin - récupérer toutes les demandes
export async function GET(request: Request) {
  try {
    // Vérification auth admin
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || authHeader !== "Basic QDRtaW46QWRtaW4wMjA=") {
      return NextResponse.json({ error: "Accès refusé" }, { status: 401 });
    }

    const applications = await db
      .select()
      .from(creditApplications)
      .orderBy(desc(creditApplications.createdAt))
      .all();

    return NextResponse.json({ success: true, applications });
  } catch (error) {
    console.error("Erreur GET applications:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST pour l'admin - mettre à jour le statut d'une demande
export async function PUT(request: Request) {
  try {
    if (!validateAdminAuth(request)) {
      return NextResponse.json({ error: "Accès refusé" }, { status: 401 });
    }

    const body = await request.json();
    const { intent, applicationId, status } = body;

    if (intent !== "update_application_status") {
      return NextResponse.json({ error: "Intention non reconnue" }, { status: 400 });
    }

    if (!applicationId || !status) {
      return NextResponse.json({ error: "Données incomplètes" }, { status: 400 });
    }

    const validStatuses = ["Nouveau", "En cours", "Contacté", "Approuvé", "Refusé"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Statut invalide" }, { status: 400 });
    }

    const now = new Date().toISOString();

    await db
      .update(creditApplications)
      .set({ status, updatedAt: now })
      .where(eq(creditApplications.id, Number(applicationId)));

    return NextResponse.json({ success: true, message: `Statut mis à jour : ${status}` });
  } catch (error) {
    console.error("Erreur PUT application:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}