import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://corus-bank.com";

  const routes = [
    "",
    "/calcul-pret",
    "/login",
    "/register",
    "/our-team",
    "/privacy-policy",
    "/contact",
    "/terms-and-conditions",
    "/legal-notice",
    "/dashboard",
    "/dashboard/cartes",
    "/dashboard/virement",
    "/dashboard/finance",
    "/dashboard/details",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}