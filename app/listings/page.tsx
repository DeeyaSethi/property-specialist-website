import type { Metadata } from "next";
import Image from "next/image";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Badge from "../(site)/components/ui/Badge";
import ListingsBrowser from "../(site)/components/ListingsBrowser";
import { getListings } from "../lib/listings";
import { TEL_HREF, whatsapp } from "../lib/contact";

// Re-render at most every 5 minutes so new sheet rows show up without a deploy.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Plots & Farmland for Sale",
  description:
    "Current plots and farmland for sale in Vrindavan, Sonipat and Gurgaon. Call or WhatsApp us for details and a site visit.",
  alternates: { canonical: "/listings" },
};

const AREAS = [
  {
    name: "Sonipat",
    img: "/images/sonipat-farmhouse.png",
    body: "Plots near Kundli, along NH-44 and the KMP Expressway, out to the university belt. You get residential plots at prices that still make sense, with Delhi and the airport corridor within reach. It suits first home buyers and anyone who wants to hold land while the area builds up.",
  },
  {
    name: "Gurgaon",
    img: "/images/gurgaon-skyline.png",
    body: "Residential plots and farmhouse land across New Gurgaon, the Dwarka Expressway belt, Sohna and Pataudi. This is the market for buyers who want a plot in a growing part of NCR, or a weekend farmhouse within a short drive of the city. Prices swing a lot from pocket to pocket, so an honest read matters most here.",
  },
  {
    name: "Vrindavan",
    img: "/images/vrindavan-luxury.png",
    body: "Plots and farmland near the temples, along Parikrama Marg and the Yamuna Expressway. People buy here for a second home close to the dham, for farmland, or to hold land as the Expressway corridor grows. Titles need careful checking in this belt, and that is exactly what we do before you commit.",
  },
];

const STEPS = [
  {
    title: "First call",
    body: "Tell us your budget, the area you have in mind and what the land is for. We shortlist plots that actually fit, instead of showing you everything.",
  },
  {
    title: "Site visit",
    body: "We come to the plot with you, walk the boundaries, and show you the access, the surroundings and what is really on the ground.",
  },
  {
    title: "Checks and price",
    body: "We check the title, the approvals and the dues, and tell you what the plot is worth, not just the asking price. If something is wrong, we say so.",
  },
  {
    title: "Paperwork and registry",
    body: "We help you negotiate, get the agreement and payments in order, and stay with you right through registry and mutation.",
  },
];

const CHECKS = [
  {
    title: "Title and ownership",
    body: "We confirm who really owns the land and trace the chain of title, so you are buying from the right person with a clean record.",
  },
  {
    title: "Approvals and zoning",
    body: "We check the land use, the layout approvals and whether the plot is meant for what you want to build. Agricultural, residential and farmhouse land are not the same thing.",
  },
  {
    title: "Encumbrances and dues",
    body: "We look for loans, liens, court cases and unpaid dues against the land, so nothing from the past follows you after the sale.",
  },
  {
    title: "Physical site and access",
    body: "We walk the actual plot, match the boundaries against the papers, and make sure there is a proper road and clear access. On the ground and on paper should agree.",
  },
  {
    title: "A fair price",
    body: "We tell you what similar land is really selling for in that pocket, so you pay what the plot is worth and not a rupee more.",
  },
  {
    title: "Clean paperwork",
    body: "We get the agreement, the payments, the stamp duty and the registry papers in order, and explain each one before you sign.",
  },
];

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <main className="font-sans">
      {/* Hero */}
      <Section bg="gradient" size="lg" width="wide" className="overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 flex justify-center lg:justify-start">
              <Badge>Plots &amp; farmland in Delhi NCR &amp; Vrindavan</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-(--color-navy) leading-[1.1] mb-5">
              Plots and farmland worth buying, in Sonipat, Gurgaon and Vrindavan
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-7 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We help you find the right plot, tell you what it is actually worth, and check the title and
              approvals before you pay a rupee. We walk the site with you and stay with you right through
              registry.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm font-medium text-(--color-navy) mb-8">
              <span>16 years in real estate</span>
              <span className="text-(--color-gold)">&middot;</span>
              <span>&#8377;250 crore+ in deals closed</span>
              <span className="text-(--color-gold)">&middot;</span>
              <span>Sonipat, Gurgaon and Vrindavan</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button href={TEL_HREF}>Call now</Button>
              <Button
                href={whatsapp("Hi Property Specialist, I'd like to see some plots")}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                WhatsApp us
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <Image
                src="/images/delhi-ncr-aerial.jpg"
                alt="Aerial view of a residential plotted township in Delhi NCR"
                fill
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Areas we cover */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Areas we cover</h2>
          <p className="text-lg text-gray-600">
            We stick to three markets we have worked for years, so we know which pockets hold value and which
            ones to leave alone. Here is the kind of land in each, and who it tends to suit.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {AREAS.map((area) => (
            <div key={area.name} className="premium-card rounded-xl overflow-hidden flex flex-col">
              <div className="relative h-48">
                <Image
                  src={area.img}
                  alt={`Plots and farmland in ${area.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-(--color-navy) mb-2">{area.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{area.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* How buying a plot works */}
      <Section bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">How buying a plot works</h2>
          <p className="text-lg text-gray-600">
            From the first call to the day the plot is in your name, here is how we work with you.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {STEPS.map((step, i) => (
            <div key={step.title} className="premium-card p-6 rounded-xl flex flex-col">
              <div className="text-2xl font-bold text-(--color-gold) font-serif mb-3">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-bold text-(--color-navy) mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* What we check */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            What we check before you buy
          </h2>
          <p className="text-lg text-gray-600">
            The land is the easy part. These are the checks that protect your money, and we do them on every
            plot.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CHECKS.map((check) => (
            <div key={check.title} className="premium-card p-6 rounded-xl">
              <h3 className="text-lg font-bold text-(--color-navy) mb-2">{check.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{check.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why people buy through us */}
      <Section bg="muted" className="border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-6">
            Why people buy land through us
          </h2>
          <div className="flex flex-col items-center gap-5">
            <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-(--color-gold)">
              <Image
                src="/images/manoj-sethi.jpg"
                alt="Manoj Sethi, Property Specialist"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic max-w-2xl">
              &ldquo;In 16 years and &#8377;250 crore+ of deals, I have learned that the land is the easy part.
              The paperwork is where people get hurt, so we check it first, every time. I would rather lose a
              sale than put you on the wrong plot.&rdquo;
            </blockquote>
            <div className="text-sm font-semibold text-(--color-navy)">
              Manoj Sethi
              <span className="block font-normal text-gray-500">Property Specialist</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Live availability */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Plots available right now</h2>
          <p className="text-lg text-gray-600">
            A live list of the plots and farmland we currently have, across Sonipat, Gurgaon and Vrindavan.
            Prices and availability change often, so call or WhatsApp us for the latest and to book a site
            visit.
          </p>
        </div>
        {listings.length > 0 ? (
          <ListingsBrowser listings={listings} />
        ) : (
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-(--color-navy) mb-3">New plots come in often</h3>
            <p className="text-gray-600 mb-8">
              We update our available plots regularly. Call or WhatsApp us and we will send you the current
              list that fits your budget and location.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button href={TEL_HREF}>Call us</Button>
              <Button
                href={whatsapp("Hi, please send me your current plots list")}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Ask on WhatsApp
              </Button>
            </div>
          </div>
        )}
      </Section>

      {/* Closing CTA */}
      <Section bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Badge>Have a plot in mind?</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Tell us what you are looking for
          </h2>
          <p className="text-lg mb-8 text-gray-600">
            Give us your budget and the area, and we will send you plots that fit and set up a site visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call now</Button>
            <Button
              href={whatsapp("Hi Property Specialist, I'd like to see some plots")}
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
