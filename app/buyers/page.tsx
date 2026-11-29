import type { Metadata } from "next";
import Link from "next/link";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Badge from "../(site)/components/ui/Badge";
import Hero from "../(site)/components/ui/Hero";
import { TEL_HREF, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "Buying & Investing in Plots",
  description:
    "Plots and farmland across Delhi NCR, Vrindavan, Ayodhya and Khatu Shyam, for a home or to invest. We check title and approvals and visit the site with you.",
  alternates: { canonical: "/buyers" },
};

const LOCATIONS = [
  {
    name: "Delhi NCR",
    href: "/plots-in-delhi-ncr",
    line: "Plotted and farmhouse land across Sonipat, Gurgaon and the Greater Noida belt.",
  },
  {
    name: "Sonipat",
    href: "/plots-in-sonipat",
    line: "Plots near Kundli, NH-44 and the KMP Expressway, out to the university belt.",
  },
  {
    name: "Gurgaon",
    href: "/plots-in-gurgaon",
    line: "Plots and farmhouse land across New Gurgaon, the Dwarka Expressway belt, Sohna and Pataudi.",
  },
  {
    name: "Vrindavan",
    href: "/farmland-near-vrindavan",
    line: "Plots and farmland near the temples, Parikrama Marg and the Yamuna Expressway.",
  },
  {
    name: "Ayodhya",
    href: "/plots-in-ayodhya",
    line: "Plots near the Ram Mandir, the new airport and the Naya Ayodhya belt.",
  },
  {
    name: "Khatu Shyam",
    href: "/plots-in-khatu-shyam",
    line: "Land near the Khatu Shyam Ji temple, for second homes, guesthouses and holding.",
  },
];

export default function BuyersPage() {
  return (
    <main className="font-sans">
      <Hero
        image="/images/ResidentialProperties.jpg"
        imageAlt="Residential plots and farmland in Delhi NCR"
        badge="For buyers & investors"
        title="Buying or investing in a plot"
        subtitle="Whether it is a home to build on or land to hold, we shortlist a few plots that fit your budget, give you an honest read on what they are worth, check the paperwork, and take you to see them before you decide."
      >
        <Button href="#contact" variant="gold">
          Tell us what you want
        </Button>
      </Hero>

      <Section bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">What we help you buy</h2>
          <p className="text-lg text-gray-600">
            The same land works for a family building a home and for an investor holding for the long run. We
            check it ourselves either way.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          <div className="premium-card p-7 rounded-xl text-center">
            <h3 className="text-lg font-bold text-(--color-navy) mb-2">Residential plots</h3>
            <p className="text-gray-600 text-sm">Approved plots in developing sectors, ready to build on.</p>
          </div>
          <div className="premium-card p-7 rounded-xl text-center">
            <h3 className="text-lg font-bold text-(--color-navy) mb-2">Farmhouse plots</h3>
            <p className="text-gray-600 text-sm">Land for a weekend place or second home near the city.</p>
          </div>
          <div className="premium-card p-7 rounded-xl text-center">
            <h3 className="text-lg font-bold text-(--color-navy) mb-2">Farmland</h3>
            <p className="text-gray-600 text-sm">Agricultural land around Vrindavan, Goverdhan and beyond.</p>
          </div>
          <div className="premium-card p-7 rounded-xl text-center">
            <h3 className="text-lg font-bold text-(--color-navy) mb-2">Due diligence</h3>
            <p className="text-gray-600 text-sm">
              We trace the title and mutation and confirm approvals before you commit.
            </p>
          </div>
        </div>
      </Section>

      {/* Where we work (the location pages, for buyers and investors alike) */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Where we work</h2>
          <p className="text-lg text-gray-600">
            We stay close to the markets we know. Pick a location to see what we have there and what we check
            before you buy.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {LOCATIONS.map((loc) => (
            <Link
              key={loc.name}
              href={loc.href}
              className="group premium-card rounded-xl p-6 flex flex-col"
            >
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">{loc.name}</h3>
              <p className="text-gray-600 text-sm mb-4 flex-1">{loc.line}</p>
              <span className="flex items-center text-(--color-navy) font-semibold group-hover:text-(--color-gold) transition-colors">
                View plots in {loc.name}
                <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="contact" bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Badge>Ready to buy or invest?</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">Find the right plot</h2>
          <p className="text-lg mb-8 text-gray-600">
            Tell us your budget and what the land is for, a home or an investment, and we will show you what
            fits.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call us</Button>
            <Button
              href={whatsapp("Hi, I'm looking to buy or invest in a plot")}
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
