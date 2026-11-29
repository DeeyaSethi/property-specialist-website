import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./(site)/components/Header";
import Footer from "./(site)/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.propertyspecialist.in"),
  title: {
    default: "Plots, Farmland & Real Estate Funding | Property Specialist",
    template: "%s | Property Specialist",
  },
  description:
    "Plots and farmland across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam, plus home loans and project funding. We check title and approvals and visit with you.",
  openGraph: {
    type: "website",
    title: "Plots, Farmland & Real Estate Funding | Property Specialist",
    description:
      "Plots and farmland across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam, plus home loans and project funding. We check title and approvals and visit with you.",
    url: "https://www.propertyspecialist.in",
    siteName: "Property Specialist",
    locale: "en_IN",
    images: [
      {
        url: "/images/ResidentialProperties.jpg",
        alt: "Property Specialist, plots and farmland in Delhi NCR and Vrindavan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plots, Farmland & Real Estate Funding | Property Specialist",
    description:
      "Plots and farmland across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam, plus home loans and project funding. Title and approvals checked.",
    images: ["/images/ResidentialProperties.jpg"],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-THHBSG8M');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className={`antialiased ${inter.variable} ${playfairDisplay.variable}`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-THHBSG8M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <script
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "Property Specialist",
              url: "https://www.propertyspecialist.in",
              image: "https://www.propertyspecialist.in/images/logo-no-bg.png",
              logo: "https://www.propertyspecialist.in/images/logo-no-bg.png",
              areaServed: ["Delhi NCR", "Sonipat", "Gurgaon", "Noida", "Vrindavan", "Mathura", "Ayodhya", "Khatu Shyam", "Sikar"],
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Cottage No 13 A, Balraj Khanna Marg, near Shadipur Metro Station, Patel Nagar",
                addressLocality: "New Delhi",
                addressRegion: "Delhi",
                addressCountry: "IN",
              },
              telephone: "+919910070102",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "09:00",
                closes: "19:00",
              },
              sameAs: ["https://www.instagram.com/propertyspecialist.in/"],
              knowsAbout: [
                "Residential plots",
                "Farmland & farmhouses",
                "Agricultural land",
                "Land investment advisory",
                "Property finance & loans",
              ],
            }),
          }}
        />
        <Header />
        <div className="min-h-[60vh]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
