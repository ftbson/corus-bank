"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-links-grid">
          {/* Kolom HULP & CONTACT */}
          <div className="footer-col">
            <h3>CorusBank Ondersteuning</h3>
            <ul>
              <li>
                <Link href="tel:+4367858216163">
                  <i className="fa-solid fa-phone icon-left"></i> +43 678 582 161 63
                </Link>
              </li>
              <li>
                <Link href="mailto:contact@corus-bank.com">
                  <i className="fa-solid fa-envelope icon-left"></i> contact@corus-bank.com
                </Link>
              </li>
              <li className="phone-line">
                <span>Ma - Vr: 8:00 tot 18:00 uur</span>
              </li>
              <li>
                {/* <Link href="#"><i className="fa-regular fa-circle-question icon-left"></i> Veelgestelde vragen & Locaties</Link> */}
              </li>
            </ul>
          </div>

          {/* Kolom VEILIGHEID & JURIDISCH */}
          <div className="footer-col">
            <h3>Veiligheid & Juridisch</h3>
            <ul>
              {/* <li><Link href="/nl/cards">Kaart blokkeren</Link></li> */}
              <li><Link href="/nl/privacy-policy">Gegevensbescherming & Privacy</Link></li>
              <li><Link href="/nl/legal-notice">Juridische kennisgeving</Link></li>
              <li><Link href="/nl/terms-and-conditions">Algemene voorwaarden</Link></li>
            </ul>
          </div>

          {/* Kolom OVER ONS */}
          <div className="footer-col">
            <h3>CorusBank</h3>
            <ul>
              {/* <li><Link href="#">Over ons</Link></li> */}
              <li><Link href="/nl/our-team">Ons Directiekomitee</Link></li>
              <li><Link href="/nl/contact">Contact</Link></li>
              {/* <li><Link href="#">Toegankelijkheid</Link></li> */}
            </ul>
          </div>
        </div>

        {/* KNOP TERUG NAAR BOVEN */}
        <button className="scroll-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Terug naar boven">
          <i className="fa-solid fa-arrow-up"></i>
        </button>

        {/* ONDERKANT VAN DE FOOTER */}
        <div className="footer-bottom">
          <p style={{ fontSize: "12px", textAlign: "center", color: "#64748b", marginTop: "15px" }}>
            &copy; {new Date().getFullYear()} CorusBank AG. Alle rechten voorbehouden.
          </p>
        </div>

      </div>
    </footer>
  );
}