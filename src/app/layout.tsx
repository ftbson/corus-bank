import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "./layout.css"; 
import ClientLayout from "./ClientLayout";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap", 
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
}); 

export const metadata: Metadata = {
  metadataBase: new URL("https://corus-bank.com"),

  title: {
    default: "Corus Bank",
    template: "%s | Corus Bank",
  },

  description:
    "Corus Bank — Discover our banking services, financial solutions and information.",

  keywords: [
    "Corus Bank",
    "Corus Bank",
    "bank",
    "banking",
    "financial services",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://corus-bank.com/",
    languages: {
      "en-US": "https://corus-bank.com/",
      de: "https://corus-bank.com/de",
      nl: "https://corus-bank.com/nl",
    },
  },

  icons: {
    icon: "/img/log.png",
    shortcut: "/img/log.png",
    apple: "/img/log.png",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://corus-bank.com/",
    siteName: "Corus Bank",
    title: "Corus Bank",
    description:
      "Discover Corus Bank's banking services and financial solutions.",
    images: [
      {
        url: "/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Corus Bank",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Corus Bank",
    description:
      "Discover Corus Bank's banking services and financial solutions.",
    images: ["/img/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Import Font Awesome 6 icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#06a97d" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CorusBank" />
        <link rel="apple-touch-icon" href="/img/icon-192.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/img/icon-512.png" />
      </head>
      <body className={`${poppins.className} ${poppins.variable}`}>
        <ClientLayout>{children}</ClientLayout>
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('ServiceWorker registration successful:', registration.scope);
                    })
                    .catch(function(error) {
                      console.log('ServiceWorker registration failed:', error);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}