import React from "react";
import Link from "next/link";

interface Executive {
  id: number;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedinUrl: string;
}

const executives: Executive[] = [
  {
    id: 1,
    name: "Alexander von Berg",
    role: "Chief Executive Officer (CEO)",
    bio: "Über 20 Jahre Erfahrung im Privat- und Investmentbanking in Europa. Steuert die strategische Ausrichtung und digitale Transformation der CorusBank.",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 2,
    name: "Elena Rostova",
    role: "Chief Technology Officer (CTO)",
    bio: "Pionierin für cloudbasierte Banking-Plattformen und Cybersicherheitsarchitekturen. Verantwortet das digitale Ökosystem und die Kerninfrastruktur.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 3,
    name: "Marcus Gruber",
    role: "Chief Risk & Compliance Officer (CRO)",
    bio: "Experte für europäische Regulierungsrahmen und Finanzcompliance. Sichert institutionelle Stabilität und die Einhaltung gesetzlicher Vorgaben.",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 4,
    name: "Sophie Laurent",
    role: "Chief Financial Officer (CFO)",
    bio: "Ehemalige Wirtschaftsprüferin und Finanzstrategin. Überwacht die Unternehmensfinanzen, Kapitalallokation und die langfristige Finanzplanung.",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 5,
    name: "David Hoffmann",
    role: "Leiter Privatkunden & Private Banking",
    bio: "Spezialist für kundenorientierte Finanzprodukte und Vermögensverwaltung. Treibt Innovationen im Privatkundengeschäft voran.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
];

export default function OurTeamPage() {
  return (
    <div className="b99-view-wrapper legal-page-container">
      {/* BANNER */}
      <div className="b99-finance-banner" style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h2>Vorstand & Führungsteam</h2>
            <p>Lernen Sie die Führungskräfte kennen, die die Zukunft der CorusBank gestalten.</p>
          </div>
          
        </div>
      </div>

      {/* TEAM GRID */}
      <div className="team-grid">
        {executives.map((exec) => (
          <div key={exec.id} className="b99-card-panel team-card">
            <div className="team-image-wrapper">
              <img
                src={exec.photoUrl}
                alt={exec.name}
                className="team-member-photo"
              />
            </div>
            <div className="team-card-content">
              <h3 className="team-member-name">{exec.name}</h3>
              <span className="team-member-role">{exec.role}</span>
              <p className="team-member-bio">{exec.bio}</p>
              
              <div className="team-social-links">
                {/* <a href={exec.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn-Profil von ${exec.name}`}>
                  <i className="fa-brands fa-linkedin"></i> Auf LinkedIn verbinden
                </a> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}