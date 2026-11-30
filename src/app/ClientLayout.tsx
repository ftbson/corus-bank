"use client";

import { usePathname } from "next/navigation";

import NavbarEn from "@/components/Navbar";
import FooterEn from "@/components/Footer";

import NavbarDe from "@/components/de/Navbar";
import FooterDe from "@/components/de/Footer";

import NavbarNl from "@/components/nl/Navbar";
import FooterNl from "@/components/nl/Footer";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({
  children,
}: ClientLayoutProps) {
  const pathname = usePathname();

  const isGerman =
    pathname === "/de" || pathname.startsWith("/de/");

  const isDutch =
    pathname === "/nl" || pathname.startsWith("/nl/");

  const isLoginPage =
    pathname === "/login" ||
    pathname === "/de/login" ||
    pathname === "/nl/login";

  const isDashboardPage =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/de/dashboard" ||
    pathname.startsWith("/de/dashboard/") ||
    pathname === "/nl/dashboard" ||
    pathname.startsWith("/nl/dashboard/");

  const isAdminPage =
    pathname === "/admin" ||
    pathname.startsWith("/admin/");

  const hideNavAndFooter =
    isLoginPage ||
    isDashboardPage ||
    isAdminPage;

  const ActiveNavbar = isGerman
    ? NavbarDe
    : isDutch
      ? NavbarNl
      : NavbarEn;

  const ActiveFooter = isGerman
    ? FooterDe
    : isDutch
      ? FooterNl
      : FooterEn;

  return (
    <div className="site-wrapper">
      {!hideNavAndFooter && <ActiveNavbar />}

      <main id="main-content">
        {children}
      </main>

      {!hideNavAndFooter && <ActiveFooter />}
    </div>
  );
}