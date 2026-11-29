import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Badge from "../(site)/components/ui/Badge";
import Hero from "../(site)/components/ui/Hero";
import { TEL_HREF, PHONE_DISPLAY, EMAIL, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "Finance & Funding",
  description:
    "High-value funding for builders, developers and HNIs, from ₹20 crore to ₹500 crore and above, via banks and NBFCs. Plus home loans, LAP and NRI support for buyers.",
  openGraph: {
    type: "website",
    title: "Real Estate & Corporate Funding | Property Specialist",
    description:
      "High-value funding for builders, developers and HNIs, from ₹20 crore to ₹500 crore and above, plus home loans for buyers.",
    url: "https://www.propertyspecialist.in/finance",
    siteName: "Property Specialist",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-developers.jpg",
        alt: "Real estate and corporate funding by Property Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate & Corporate Funding | Property Specialist",
    description:
      "High-value funding for builders, developers and HNIs, from ₹20 crore to ₹500 crore and above, plus home loans for buyers.",
    images: ["/images/hero-developers.jpg"],
  },
  alternates: { canonical: "/finance" },
};

const WA_BUYER = whatsapp("Hi, I'd like help with finance for a plot or home");
const WA_PROFILE = whatsapp("Hi, I'd like to discuss project funding for a builder or developer.");

const BUYER_SERVICES = [
  {
    title: "Home loans",
    body: "Loans to buy a plot or build a home, matched to what you can comfortably carry.",
  },
  {
    title: "Loan against property",
    body: "Raise funds against a property you already own, for whatever you need next.",
  },
  {
    title: "NRI support",
    body: "Documentation and coordination for buyers living abroad, handled end to end.",
  },
];

// Gold line icons for the builder funding cards.
const icons = {
  tower: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 21h16.5M5.25 3v18m13.5-18v18M9 6.75h6M9 10.5h6M9 14.25h6m-6 6.75v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
    />
  ),
  trend: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18 9 11.25l4.5 4.5L21.75 6M21.75 6H16.5m5.25 0v5.25"
    />
  ),
  shield: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.96 11.96 0 0 1 3.6 6 12 12 0 0 0 3 9.75c0 5.59 3.82 10.29 9 11.62 5.18-1.33 9-6.03 9-11.62 0-1.31-.21-2.57-.6-3.75h-.15c-3.2 0-6.1-1.25-8.25-3.29Z"
    />
  ),
} as const;

const BUILDER_SERVICES = [
  {
    key: "tower",
    title: "Real estate project funding",
    body: "Funding built around a project's own financials: the collateral on the table, the receivables coming in and the business behind it. A structure the project can actually carry.",
  },
  {
    key: "trend",
    title: "HNI & promoter funding",
    body: "High-value funding for promoters and HNIs against eligible real estate. A loan against a property, liquidity against a portfolio, or funding to back an expansion.",
  },
  {
    key: "shield",
    title: "NPA & stressed-asset funding",
    body: "If an account has slipped into NPA or an exposure has turned stressful, resolution-oriented structuring, refinance where feasible, and funding against the eligible assets underneath.",
  },
] as const;

const AUDIENCE = [
  "Builders and real estate developers",
  "Group promoters and directors",
  "Owners of commercial and residential projects",
  "HNIs and business owners",
  "Investors putting money into real estate",
  "Borrowers carrying NPA or stressed accounts",
];

function GoldIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-6 w-6 text-(--color-royal-gold)"
        aria-hidden
      >
        {children}
      </svg>
    </span>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`h-5 w-5 text-(--color-gold) flex-shrink-0 ${className}`}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export default function FinancePage() {
  return (
    <main className="font-sans">
      <script
        suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FinancialService",
            name: "Finance by Property Specialist",
            description:
              "High-value funding from ₹20 crore to ₹500 crore+ for builders, developers, promoters and HNIs, arranged through banks and NBFCs, plus home loans, loan against property and NRI support for buyers.",
            url: "https://www.propertyspecialist.in/finance",
            telephone: "+919910070102",
            areaServed: ["Delhi NCR", "Delhi", "Gurgaon", "Sonipat", "Vrindavan", "India"],
            serviceType: [
              "Builder and developer finance",
              "Real estate project finance",
              "Construction finance",
              "HNI and promoter funding",
              "NPA and stressed-asset funding",
              "Home loans",
              "Loan against property",
              "NRI home loans",
            ],
            provider: {
              "@type": "Organization",
              name: "Property Specialist",
              url: "https://www.propertyspecialist.in",
              telephone: "+919910070102",
              founder: { "@type": "Person", name: "Manoj Sethi" },
              sameAs: ["https://www.instagram.com/propertyspecialist.in/"],
            },
          }),
        }}
      />

      {/* Hero */}
      <Hero
        image="/images/hero-developers.jpg"
        imageAlt="Real estate and corporate funding for builders and developers"
        badge="Real estate & corporate funding"
        size="tall"
        title={<>Real estate and corporate funding, &#8377;500 crore and above</>}
        subtitle={
          <>
            High-value funding for builders, developers, promoters and HNIs, from &#8377;20 crore to
            &#8377;500 crore and above, arranged through the banks and NBFCs Manoj has worked with for years.
            Home loans and loan against property for buyers too, anywhere in India.
          </>
        }
        note={
          <>
            Or call{" "}
            <a href={TEL_HREF} className="font-semibold text-white hover:text-(--color-royal-gold)">
              {PHONE_DISPLAY}
            </a>{" "}
            to discuss your requirement. Every day, 9 AM to 7 PM.
          </>
        }
        stats={[
          { value: "16 yrs", label: "in real estate" },
          { value: "₹250 cr+", label: "closed since 2010" },
        ]}
      >
        <Button href="#builders" variant="gold">
          See funding solutions
        </Button>
        <Button href="#buyers" variant="outlineLight">
          Home loans for buyers
        </Button>
      </Hero>

      {/* For builders and developers (the core funding vertical) */}
      <Section id="builders" bg="muted" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            Funding for builders, developers and HNIs
          </h2>
          <p className="text-lg text-gray-600">
            This is where most of our finance work sits. We arrange high-value funding from &#8377;20 crore to
            &#8377;500 crore and above for builders, developers, promoters, business owners and HNIs, through
            the banks and NBFCs we deal with directly. We are not a lender; our work is understanding the
            transaction, the asset and the numbers, and structuring the funding around them. No professional
            fee to start, and any terms are agreed with you upfront.
          </p>
        </div>

        {/* Featured: builder & developer finance */}
        <div className="rounded-2xl bg-(--color-navy) text-white p-8 md:p-10 mb-6 flex flex-col md:flex-row gap-6 md:gap-8">
          <div className="flex-shrink-0 flex md:block justify-center">
            <GoldIcon>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.75a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21M3 3h12"
              />
            </GoldIcon>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h3 className="text-2xl font-bold text-white">Builder &amp; developer finance</h3>
              <span className="rounded-full border border-(--color-royal-gold)/60 text-(--color-royal-gold) text-xs font-semibold px-3 py-1">
                Core service
              </span>
            </div>
            <p className="text-white/80 leading-relaxed max-w-3xl">
              Funding for project execution, new launches and land acquisition, along with funding against sold
              and unsold inventory, receivables and working capital. Where there is existing exposure to
              refinance or resolve, we structure that too.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {BUILDER_SERVICES.map((s) => (
            <div key={s.key} className="rounded-2xl bg-(--color-navy) text-white p-7 flex flex-col">
              <GoldIcon>{icons[s.key]}</GoldIcon>
              <h3 className="text-xl font-bold text-white mt-5 mb-2">{s.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl md:text-2xl font-bold text-(--color-navy) text-center mb-6">Who this is for</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {AUDIENCE.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 premium-card rounded-xl px-5 py-4 text-(--color-navy) font-medium"
              >
                <Check className="mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="#contact">Discuss your requirement</Button>
            <Button href={WA_PROFILE} target="_blank" rel="noopener noreferrer" variant="secondary">
              WhatsApp Manoj
            </Button>
          </div>
        </div>
      </Section>

      {/* For home buyers (the secondary leg) */}
      <Section id="buyers" bg="white" className="border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-4">
            And home loans for buyers
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Buying a plot or a home is as much about the funding as the land. We work with the same lenders
            every day, so we can tell you early what you are likely to qualify for and keep the paperwork
            moving, anywhere in India.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {BUYER_SERVICES.map((s) => (
              <div key={s.title} className="premium-card p-7 rounded-xl text-center">
                <h3 className="text-lg font-bold text-(--color-navy) mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call us</Button>
            <Button href={WA_BUYER} target="_blank" rel="noopener noreferrer" variant="secondary">
              WhatsApp us
            </Button>
          </div>
        </div>
      </Section>

      {/* Why people work with us */}
      <Section bg="muted" width="wide" className="border-t border-gray-200">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none order-1 lg:order-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <Image
                src="/images/hero-investors.jpg"
                alt="Manoj Sethi, Property Specialist"
                fill
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-5">
              Why people come to us for finance
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Manoj Sethi has 28 years of professional experience across education, financial services and real
              estate, including 16 years in real estate since 2010, with more than &#8377;250 crore in deals
              closed across Delhi NCR and Vrindavan. He reads the property side and the money side of a deal, so
              he knows what a lender will ask before they ask it. Whether it is a home loan or a large project,
              you deal with someone who understands the asset and the numbers, and builds the funding around
              them.
            </p>
            <Link
              href="/about"
              className="inline-block font-semibold text-(--color-navy) hover:text-(--color-gold)"
            >
              More about Manoj Sethi
            </Link>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" bg="white" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Badge>Talk to us about finance</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Tell us what you need to fund
          </h2>
          <p className="text-lg mb-8 text-gray-600 leading-relaxed">
            A home loan, a loan against property, or funding for a project. Tell us what you are planning, and
            we will tell you honestly whether we can help and what the next step looks like.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call Manoj</Button>
            <Button href={WA_BUYER} target="_blank" rel="noopener noreferrer" variant="secondary">
              WhatsApp us
            </Button>
          </div>
          <p className="mt-6 text-gray-600">
            Call{" "}
            <a href={TEL_HREF} className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              {PHONE_DISPLAY}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              {EMAIL}
            </a>
            .
          </p>
          <p className="mt-8 text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
            Property Specialist is a funding advisor and facilitator, not a lender. All funding is subject to
            the lender&apos;s own assessment and approval, and nothing is guaranteed.
          </p>
        </div>
      </Section>
    </main>
  );
}
