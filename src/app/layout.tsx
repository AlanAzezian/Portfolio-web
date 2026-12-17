import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Alan Azezian — Desarrollador Web Full-Stack",
    template: "%s · Alan Azezian",
  },
  description:
    "Portfolio de Alan Azezian, Desarrollador Web Full-Stack en Buenos Aires. Aplicaciones web modernas, rápidas y escalables con Next.js, React, TypeScript, C# y SQL Server.",
  metadataBase: new URL("https://alan-azezian.netlify.app"),
  openGraph: {
    title: "Alan Azezian — Desarrollador Web Full-Stack",
    description:
      "Construyo aplicaciones web modernas, rápidas y escalables enfocadas en resolver problemas reales. Casos de estudio, stack técnico y contacto.",
    url: "https://alan-azezian.netlify.app/",
    siteName: "Alan Azezian — Portfolio",
    locale: "es_AR",
    type: "website",
    // TODO: Agregar una imagen Open Graph real (1200x630) en public/og-image.png y descomentar:
    // images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Alan Azezian — Desarrollador Web Full-Stack" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan Azezian — Desarrollador Web Full-Stack",
    description:
      "Aplicaciones web modernas, rápidas y escalables enfocadas en resolver problemas reales.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface selection:bg-electric-blue/20 selection:text-electric-blue`}
      >
        <LanguageProvider>
          <div className="min-h-screen flex flex-col relative overflow-x-clip">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
