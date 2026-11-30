import React from "react";
import Link from "next/link";
import Image from "next/image";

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
    bio: "Over 20 years of experience in retail and investment banking across Europe. Leading CorusBank's strategic direction and digital transformation.",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 2,
    name: "Elena Rostova",
    role: "Chief Technology Officer (CTO)",
    bio: "Pioneer in cloud-native banking platforms and cybersecurity architectures. Spearheading CorusBank's core digital ecosystem and infrastructure.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 3,
    name: "Marcus Gruber",
    role: "Chief Risk & Compliance Officer (CRO)",
    bio: "Expert in European regulatory frameworks and financial compliance. Ensures institutional stability, risk mitigation, and strict legal compliance.",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 4,
    name: "Sophie Laurent",
    role: "Chief Financial Officer (CFO)",
    bio: "Former senior auditor and financial strategist. Oversees corporate finance, capital allocation, and long-term fiscal planning at CorusBank.",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    linkedinUrl: "#",
  },
  {
    id: 5,
    name: "David Hoffmann",
    role: "Head of Retail & Private Banking",
    bio: "Specialist in customer-centric financial products and private wealth management. Driving innovation in retail banking services.",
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
            <h2>Executive Leadership Team</h2>
            <p>Meet the visionaries leading CorusBank toward next-generation banking services.</p>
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
                {/* <a href={exec.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${exec.name}`}>
                  <i className="fa-brands fa-linkedin"></i> Connect on LinkedIn
                </a> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}