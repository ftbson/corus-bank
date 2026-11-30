import { NextResponse } from "next/server";
import { db } from "@/db";
import { creditApplications } from "@/db/schema";
import { eq } from "drizzle-orm";

// Fonction de validation de l'authentification Basic Admin
function validateAdminAuth(request: Request): boolean {
  const authHeader = request.headers.get("Authorization");
  return !!(authHeader && authHeader === "Basic QWRtaW46QWRtaW4wMjA=");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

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
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Format d'email invalide" },
        { status: 400 }
      );
    }

    // Validation montant
    if (typeof body.requestedAmount !== 'number' || body.requestedAmount <= 0) {
      return NextResponse.json(
        { error: "Montant demandé invalide" },
        { status: 400 }
      );
    }

    // Validation durée
    if (typeof body.desiredDuration !== 'number' || body.desiredDuration <= 0 || body.desiredDuration > 360) {
      return NextResponse.json(
        { error: "Durée invalide (1-360 mois)" },
        { status: 400 }
      );
    }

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
      dependentsCount: body.dependentsCount,
      householdComposition: body.householdComposition,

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
      rentOrMortgage: body.rentOrMortgage || null,

      // Objet du crédit
      creditType: body.creditType,
      creditPurpose: body.creditPurpose,
      requestedAmount: body.requestedAmount,
      desiredDuration: body.desiredDuration,
      maxMonthlyPayment: body.maxMonthlyPayment || null,
      linkedToAsset: body.linkedToAsset,
      assetDescription: body.assetDescription || null,
      assetCashPrice: body.assetCashPrice || null,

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
      applicationId: result.lastInsertRowid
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
      .orderBy(creditApplications.createdAt)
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