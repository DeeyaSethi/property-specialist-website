import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Badge from "../(site)/components/ui/Badge";
import { TEL_HREF, PHONE_DISPLAY, EMAIL, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "Project Finance for Builders & Developers",
  description:
    "Project finance for builders, developers and promoters, ₹20 crore to ₹500 crore+, arranged through banks and NBFCs. NPA and stressed-asset funding too.",
  alternates: { canonical: "/project-finance" },
};

const WA_PROFILE = whatsapp("Hi, please share your professional profile. I'd like to discuss project funding.");

// Gold line icons (Heroicons-style) for the funding cards.
const icons = {
  buildings: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.75a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21M3 3h12"
    />
  ),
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
};

const SERVICES = [
  {
    key: "tower",
    title: "Real estate project funding",
    body: "For a specific project, we build the funding around its own financials: the collateral on the table, the receivables coming in and the business behind it. The aim is a structure the project can actually carry, not a number that looks good on paper.",
  },
  {
    key: "trend",
    title: "HNI & promoter funding",
    body: "High-value funding for promoters and HNIs against eligible real estate. A loan against a commercial or residential property, liquidity raised against a wider portfolio, or funding to back an expansion. We work out what your assets can sensibly support.",
  },
  {
    key: "shield",
    title: "NPA & stressed-asset funding",
    body: "If an account has slipped into NPA or an exposure has turned stressful, we start with where the account and the underlying asset really stand. From there: resolution-oriented structuring, refinance where feasible, and funding against the eligible assets underneath.",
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

const APPROACH = [
  "Look at your project, assets and financials, and work out what can realistically be funded.",
  "Structure the requirement the way a bank or NBFC needs to see it.",
  "Take the case to the right lenders and coordinate it through to sanction.",
  "Keep the fee simple: nothing to start, and the consultancy fee and terms agreed upfront.",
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

export default function ProjectFinancePage() {
  return (
    <main className="font-sans">
      <script
        suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FinancialService",
            name: "Project Finance by Property Specialist",
            description:
              "Advisory and facilitation for large real-estate and corporate funding, ₹20 crore to ₹500 crore+, arranged through banks and NBFCs. Includes NPA and stressed-asset funding.",
            url: "https://www.propertyspecialist.in/project-finance",
            telephone: "+919910070102",
            areaServed: ["Delhi NCR", "Delhi", "Gurgaon", "Noida", "Sonipat", "India"],
            serviceType: [
              "Project finance",
              "Construction finance",
              "Loan against property for builders",
              "Lease rental discounting",
              "NPA and stressed-asset funding",
              "Corporate and HNI funding",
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
      <Section bg="gradient" size="lg" width="wide" className="overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 flex justify-center lg:justify-start">
              <Badge>Real estate &amp; corporate funding</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-(--color-navy) leading-[1.1] mb-5">
              Project finance for builders and developers
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We arrange funding from &#8377;20 crore to &#8377;500 crore and above for builders, developers,
              promoters and business owners, through banks and NBFCs. There is no professional fee to start,
              and any consultancy fee and terms are agreed with you upfront.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button href="#contact">Discuss a funding requirement</Button>
              <Button href={WA_PROFILE} target="_blank" rel="noopener noreferrer" variant="secondary">
                Request Manoj&apos;s profile
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <Image
                src="/images/gurgaon-skyline.png"
                alt="Corporate towers and expressway in Gurgaon, Delhi NCR"
                fill
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-(--color-navy)/50 to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-4 sm:left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-lg ring-1 ring-black/5">
              <div className="font-serif text-2xl font-bold text-(--color-navy) leading-none">
                &#8377;20 to 500 cr+
              </div>
              <div className="h-9 w-px bg-gray-200" />
              <div className="text-sm text-gray-600 leading-snug">
                arranged via
                <br />
                banks &amp; NBFCs
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What we help fund */}
      <Section bg="muted" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">What we help fund</h2>
          <p className="text-lg text-gray-600">
            We match your project and your assets to the right bank or NBFC, understand what a lender needs to
            see, and put the case together properly.
          </p>
        </div>

        {/* Featured: builder & developer finance */}
        <div className="rounded-2xl bg-(--color-navy) text-white p-8 md:p-10 mb-6 flex flex-col md:flex-row gap-6 md:gap-8">
          <div className="flex-shrink-0 flex md:block justify-center">
            <GoldIcon>{icons.buildings}</GoldIcon>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-2xl font-bold text-white">Builder &amp; developer finance</h3>
              <span className="rounded-full border border-(--color-royal-gold)/60 text-(--color-royal-gold) text-xs font-semibold px-3 py-1">
                Core service
              </span>
            </div>
            <p className="text-white/80 leading-relaxed max-w-3xl">
              This is the core of what we do. We arrange funding for project execution, new launches and land
              acquisition, along with funding against sold and unsold inventory, receivables and working
              capital. Where there is existing exposure to refinance or resolve, we structure that too.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.key} className="rounded-2xl bg-(--color-navy) text-white p-7 flex flex-col">
              <GoldIcon>{icons[s.key]}</GoldIcon>
              <h3 className="text-xl font-bold text-white mt-5 mb-2">{s.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who this is for */}
      <Section bg="white" className="border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Who this is for</h2>
            <p className="text-lg text-gray-600">
              We work with people building and running real projects and businesses, not retail borrowers.
            </p>
          </div>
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
        </div>
      </Section>

      {/* Why Manoj Sethi */}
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
              Why builders and developers work with us
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Manoj Sethi has 28 years of professional experience across education, financial services and
              real estate, including 16 years in real estate since 2010, with more than &#8377;250 crore in
              deals closed across Delhi NCR and Vrindavan. He reads the property side and the money side of a
              deal, so he knows what a lender will ask before they ask it. You are not dealing with a bank or a
              generic loan agent, but with someone who understands the transaction, the asset and the numbers,
              and builds the funding around them.
            </p>
            <ul className="space-y-3 mb-6">
              {APPROACH.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-block font-semibold text-(--color-navy) hover:text-(--color-gold)"
            >
              More about Manoj Sethi &rarr;
            </Link>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" bg="white" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Badge>Have a project to fund?</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Talk to us about a funding requirement
          </h2>
          <p className="text-lg mb-8 text-gray-600 leading-relaxed">
            Tell us about the project or the requirement and what you are trying to raise. We will tell you
            honestly whether we can help and what the next step looks like.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call Manoj</Button>
            <Button href={WA_PROFILE} target="_blank" rel="noopener noreferrer" variant="secondary">
              Request Manoj&apos;s profile
            </Button>
          </div>
          <p className="mt-6 text-gray-600">
            Call Manoj on{" "}
            <a href={TEL_HREF} className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              {PHONE_DISPLAY}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              {EMAIL}
            </a>
            .
          </p>
          <p className="mt-8 text-sm text-gray-500">
            Buying as an individual? See our{" "}
            <Link href="/finance" className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              home loans and loan against property
            </Link>
            .
          </p>
          <p className="mt-6 text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
            Property Specialist is a funding advisor and facilitator, not a lender. All funding is subject to
            the lender&apos;s own assessment and approval, and nothing is guaranteed.
          </p>
        </div>
      </Section>
    </main>
  );
}
