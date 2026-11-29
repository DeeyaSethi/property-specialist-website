import type { Metadata } from "next";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Hero from "../(site)/components/ui/Hero";
import CityListings from "../(site)/components/CityListings";
import { TEL_HREF, whatsapp } from "../lib/contact";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Plots in Ayodhya",
  description:
    "Plots in and around Ayodhya near the Ram Mandir, the new airport and the ADA master-plan area. We check Bhulekh title and ADA approvals before you buy.",
  alternates: { canonical: "/plots-in-ayodhya" },
};

export default function PlotsInAyodhyaPage() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Hero
        image="/images/ayodhya.jpg"
        imageAlt="A new road into the Ayodhya temple town with spires over the river"
        badge="Ayodhya, Uttar Pradesh"
        title="Plots in and around Ayodhya"
        subtitle={
          <>
            Since the Ram Mandir and the new airport opened, Ayodhya has seen some of the fastest land demand
            in the country. That also means rushed plotting and inflated asking prices. We help you buy on the
            records, not on the noise, checking the Bhulekh title and the ADA approvals before you pay.
          </>
        }
      >
        <Button href={TEL_HREF} variant="gold">
          Call us
        </Button>
        <Button
          href={whatsapp("Hi, I'm looking for plots in Ayodhya")}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlineLight"
        >
          Ask on WhatsApp
        </Button>
      </Hero>

      <CityListings city="Ayodhya" title="Plots we have in Ayodhya right now" />

      {/* Where we work */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Where we work around Ayodhya</h2>
          <p className="text-gray-700 mb-8 max-w-3xl">
            We stay close to the corridors the state is actually building out, and we will tell you plainly
            which plots are genuine and which are only priced on the boom.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">The temple and old city side</h3>
              <p className="text-gray-600 text-sm">
                The dense belt around the Ram Janmabhoomi and the Ram Path, close to the footfall. Land here is
                scarce and expensive, so the title and the approved use matter most of all.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">The airport &amp; Naya Ayodhya belt</h3>
              <p className="text-gray-600 text-sm">
                Around the Maharishi Valmiki International Airport and the greenfield township the Ayodhya
                Development Authority is planning. Most of the new investment demand is going here, much of it to
                hold.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Along the new path roads</h3>
              <p className="text-gray-600 text-sm">
                Plots along the widened Ram Path, Bhakti Path and Dharma Path corridors, where road access and
                tourism footfall are strongest.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">The outer and farmland belt</h3>
              <p className="text-gray-600 text-sm">
                Agricultural land further out towards the Sarayu and the bypass, for buyers who want acreage at a
                lower rate. Here the conversion and the master-plan zone are the first things to settle.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* What we check */}
      <Section className="border-t border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            What we check before we recommend a plot
          </h2>
          <p className="text-gray-700 mb-8 max-w-3xl">
            The boom pulled in a lot of agricultural land sold as ready residential plots, often without
            approval. Uttar Pradesh has its own records and authority, and this is what we go through before you
            put any money down.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">ADA approval</h3>
              <p className="text-gray-600 text-sm">
                Whether a colony or layout is approved by the Ayodhya Development Authority and sits inside the
                master plan, not an unapproved plotting on farmland.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Clear title</h3>
              <p className="text-gray-600 text-sm">
                We check the title, the khatauni and the mutation in the Bhulekh UP records, so you know the
                seller can actually sell.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Land use and zone</h3>
              <p className="text-gray-600 text-sm">
                Whether the land is still agricultural and needs conversion to residential use, and whether it
                falls in a green, recreational or acquisition zone of the master plan.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Why people are buying */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            Why people are buying in Ayodhya
          </h2>
          <ul className="content grid gap-3 text-gray-700">
            <li>
              The Ram Mandir has made Ayodhya one of India&apos;s most visited temple towns, with footfall
              running into crores a year.
            </li>
            <li>
              The new Maharishi Valmiki International Airport has put the city on the direct map for visitors and
              investors.
            </li>
            <li>
              The Uttar Pradesh government&apos;s master plan and the Naya Ayodhya township are reshaping the
              city over the coming years.
            </li>
            <li>Tourism on this scale drives real demand for hotels, guesthouses and homes, not just for plots to flip.</li>
            <li>
              Because prices ran up fast and a lot of land is unapproved, a clean, approved and converted plot is
              worth far more than a cheap one on paper.
            </li>
          </ul>
          <p className="text-sm text-gray-600 mt-6">
            We will give you the real rate for a specific pocket when you call, not a boom-time number.
          </p>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="border-t border-gray-200 bg-(--color-muted)">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">Thinking of buying in Ayodhya?</h2>
          <p className="text-lg mb-8 text-gray-700">
            Tell us your budget and whether it is for a home, a guesthouse or to hold, and we will shortlist a
            few and walk the site with you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button href={TEL_HREF}>Call us</Button>
            <Button
              href={whatsapp("Hi, I'm looking for plots in Ayodhya")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              Ask on WhatsApp
            </Button>
          </div>
          <p className="text-sm text-gray-600">
            Also buying in a temple town? See{" "}
            <a href="/plots-in-khatu-shyam" className="font-semibold text-(--color-navy) underline">
              plots in Khatu Shyam
            </a>{" "}
            or{" "}
            <a href="/farmland-near-vrindavan" className="font-semibold text-(--color-navy) underline">
              farmland near Vrindavan
            </a>
            .
          </p>
        </div>
      </Section>
    </main>
  );
}
