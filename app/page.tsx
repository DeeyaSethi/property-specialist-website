import Link from "next/link";
import Image from "next/image";
import Section from "./(site)/components/ui/Section";
import Button from "./(site)/components/ui/Button";
import Badge from "./(site)/components/ui/Badge";
import Hero from "./(site)/components/ui/Hero";
import Accordion from "./(site)/components/ui/Accordion";
import { TEL_HREF, PHONE_DISPLAY, whatsapp } from "./lib/contact";


const LOCATIONS = [
  {
    name: "Delhi NCR",
    img: "/images/DelhiNCRSkyline.jpg",
    href: "/plots-in-delhi-ncr",
    line: "Plotted and farmhouse land across Sonipat, Gurgaon and the Greater Noida belt.",
  },
  {
    name: "Sonipat",
    img: "/images/sonipat-farmhouse.png",
    href: "/plots-in-sonipat",
    line: "Plots near Kundli, NH-44 and the KMP Expressway, out to the university belt.",
  },
  {
    name: "Gurgaon",
    img: "/images/gurgaon-skyline.png",
    href: "/plots-in-gurgaon",
    line: "Plots and farmhouse land across New Gurgaon, the Dwarka Expressway belt, Sohna and Pataudi.",
  },
  {
    name: "Vrindavan",
    img: "/images/vrindavan-luxury.png",
    href: "/farmland-near-vrindavan",
    line: "Plots and farmland near the temples, Parikrama Marg and the Yamuna Expressway.",
  },
  {
    name: "Ayodhya",
    img: "/images/ayodhya.jpg",
    href: "/plots-in-ayodhya",
    line: "Plots near the Ram Mandir, the new airport and the Naya Ayodhya belt.",
  },
  {
    name: "Khatu Shyam",
    img: "/images/khatu-shyam.jpg",
    href: "/plots-in-khatu-shyam",
    line: "Land near the Khatu Shyam Ji temple, for second homes, guesthouses and holding.",
  },
];

export default function Home() {
  return (
    <main className="font-sans">
      <script
        suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Which areas do you serve?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Delhi NCR (Sonipat, Gurgaon, Delhi), Vrindavan, Ayodhya and Khatu Shyam, plus the areas nearby.",
                },
              },
              {
                "@type": "Question",
                name: "What types of land do you cover?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Mainly residential plots, farmland and farmhouse plots across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam.",
                },
              },
              {
                "@type": "Question",
                name: "Do you arrange finance as well?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, and it is a big part of what we do. For builders, developers, promoters and HNIs we arrange high-value funding, from ₹20 crore to ₹500 crore and above, through banks and NBFCs. For home buyers we arrange home loans and loan against property. Mention it when you call and we will take it from there.",
                },
              },
              {
                "@type": "Question",
                name: "What makes Property Specialist different?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We tell you what a plot is really worth, not just the asking price, and there is no pressure. You deal with us directly and we stay involved through registry.",
                },
              },
            ],
          }),
        }}
      />
      {/* Contact banner (homepage only) */}
      <div className="bg-(--color-navy) text-white py-2.5 px-6 flex justify-between items-center text-sm md:text-base border-b border-white/10 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="hidden md:inline font-medium opacity-90">Call Manoj directly:</span>
          <a href={TEL_HREF} className="font-bold text-white hover:text-(--color-gold) transition-colors">
            {PHONE_DISPLAY}
          </a>
        </div>
        <a
          href={whatsapp("Hi, I saw propertyspecialist.in and want to talk about plots")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-white hover:text-(--color-gold) transition-colors border-l border-white/20 pl-4"
        >
          WhatsApp us
        </a>
      </div>

      {/* Hero */}
      <Hero
        image="/images/ResidentialProperties.jpg"
        imageAlt="Residential plots and farmland in Delhi NCR"
        badge="Property & finance, since 2010"
        size="tall"
        title="Real estate and finance, under one roof"
        subtitle={
          <>
            Plots and farmland across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam, plus the funding behind
            them, from home loans to project finance of &#8377;500 crore and above.
          </>
        }
        note={
          <>
            Or call{" "}
            <a href={TEL_HREF} className="font-semibold text-white hover:text-(--color-royal-gold)">
              {PHONE_DISPLAY}
            </a>{" "}
            to talk to Manoj. Every day, 9 AM to 7 PM.
          </>
        }
        stats={[
          { value: "16 yrs", label: "in real estate" },
          { value: "₹250 cr+", label: "closed since 2010" },
        ]}
      >
        <Button href="/listings" variant="gold">
          See available plots
        </Button>
        <Button href="/finance" variant="outlineLight">
          Home loans &amp; funding
        </Button>
      </Hero>

      {/* What we do - the two verticals */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="mb-5 flex justify-center">
            <Badge>Property &amp; finance</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Two sides to our work</h2>
          <p className="text-lg text-gray-600">
            Property Specialist brings together two kinds of work that usually sit apart: finding the right
            land, and arranging the money behind it. Many of our clients use both, often on the same deal.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="premium-card rounded-xl overflow-hidden flex flex-col">
            <div className="relative h-52">
              <Image
                src="/images/LuxuryFarmhouses.jpg"
                alt="Farmland and farmhouse plots in Delhi NCR"
                fill
                sizes="(max-width: 768px) 90vw, 560px"
                className="object-cover"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-(--color-navy) mb-2">Plots &amp; farmland</h3>
              <p className="text-gray-600 mb-5 flex-1">
                We help you find, check and buy residential plots and farmland in Sonipat, Gurgaon and around
                Vrindavan. We give you an honest read on what the land is worth, verify the title and
                approvals, and visit every site with you before you commit.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href="/listings" className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
                  Browse plots &rarr;
                </Link>
                <Link href="/buyers" className="text-sm font-medium text-gray-500 hover:text-(--color-navy)">
                  For buyers &amp; investors
                </Link>
              </div>
            </div>
          </div>
          <div className="premium-card rounded-xl overflow-hidden flex flex-col">
            <div className="relative h-52 bg-(--color-navy)">
              <Image
                src="/images/developers.jpg"
                alt="Builder and developer project finance"
                fill
                sizes="(max-width: 768px) 90vw, 560px"
                className="object-cover"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-(--color-navy) mb-2">Finance &amp; funding</h3>
              <p className="text-gray-600 mb-5 flex-1">
                The other side is the money, and it is where we do our biggest work. For builders, developers,
                promoters and HNIs, that means high-value funding from &#8377;20 crore to &#8377;500 crore and
                above, arranged through banks and NBFCs. For a home buyer, it means a home loan, a loan against
                property, or support if you are buying from abroad.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href="/finance#builders"
                  className="font-semibold text-(--color-navy) hover:text-(--color-gold)"
                >
                  Funding for builders &amp; developers &rarr;
                </Link>
                <Link href="/finance#buyers" className="text-sm font-medium text-gray-500 hover:text-(--color-navy)">
                  Home loans &amp; LAP
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Where we work */}
      <Section id="where-we-work" bg="muted" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Where we work</h2>
          <p className="text-lg text-gray-600">
            Plots and farmland across Delhi NCR and the temple towns we know well.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <Link
              key={loc.name}
              href={loc.href}
              className="group premium-card rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative h-48">
                <Image
                  src={loc.img}
                  alt={`Plots and farmland in ${loc.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-5 text-2xl font-bold text-white">{loc.name}</h3>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-600 text-sm mb-4 flex-1">{loc.line}</p>
                <span className="flex items-center text-(--color-navy) font-semibold group-hover:text-(--color-gold) transition-colors">
                  View plots in {loc.name}
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Meet Manoj */}
      <Section bg="white">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy)">
            Meet <span className="text-(--color-dark-gold)">Manoj Sethi</span>
          </h2>
          <div className="relative w-40 h-40 lg:w-48 lg:h-48">
            <Image
              src="/images/manoj-sethi.jpg"
              alt="Manoj Sethi, Property Specialist"
              fill
              sizes="192px"
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-2xl">
            16 years in real estate and &#8377;250 crore+ in deals closed, across Delhi NCR and Vrindavan.
            Manoj will tell you what a plot is really worth, and stay straight with you from the first call
            through registry.
          </p>
          <Button href="/about">More about Manoj</Button>
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="white" className="border-t border-gray-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
              Frequently asked questions
            </h2>
            <p className="text-lg text-gray-600">The things buyers ask us most.</p>
          </div>
          <div className="animate-fade-in-up">
            <Accordion
              items={[
                {
                  id: "areas",
                  question: "Which areas do you serve?",
                  answer:
                    "Delhi NCR (Sonipat, Gurgaon, Delhi), Vrindavan, Ayodhya and Khatu Shyam, plus the areas nearby.",
                },
                {
                  id: "types",
                  question: "What types of land do you cover?",
                  answer:
                    "Mainly residential plots, farmland and farmhouse plots across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam.",
                },
                {
                  id: "finance",
                  question: "Do you arrange finance as well?",
                  answer:
                    "Yes, and it is a big part of what we do. For builders, developers, promoters and HNIs we arrange high-value funding, from ₹20 crore to ₹500 crore and above, through banks and NBFCs. For home buyers we arrange home loans and loan against property. Mention it when you call and we will take it from there.",
                },
                {
                  id: "different",
                  question: "What makes Property Specialist different?",
                  answer:
                    "We tell you what a plot is really worth, not just the asking price, and there is no pressure. You deal with us directly and we stay involved through registry.",
                },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Badge>Have a plot in mind?</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Want to see some plots?
          </h2>
          <p className="text-lg mb-8 text-gray-600 leading-relaxed">
            Call or WhatsApp and tell us what you&apos;re looking for. We&apos;ll get back to you quickly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call now</Button>
            <Button
              href={whatsapp("Hi Property Specialist, I'd like to talk about a plot")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              WhatsApp us
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
