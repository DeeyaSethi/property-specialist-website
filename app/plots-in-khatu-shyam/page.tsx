import type { Metadata } from "next";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Hero from "../(site)/components/ui/Hero";
import CityListings from "../(site)/components/CityListings";
import { TEL_HREF, whatsapp } from "../lib/contact";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Plots in Khatu Shyam",
  description:
    "Plots in and around Khatu Shyam Ji, Sikar district, Rajasthan. We check land records, conversion and approvals first, and visit the site with you.",
  alternates: { canonical: "/plots-in-khatu-shyam" },
};

export default function PlotsInKhatuShyamPage() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Hero
        image="/images/khatu-shyam.jpg"
        imageAlt="Plots and open land near the Khatu Shyam temple town in Rajasthan"
        badge="Khatu, Sikar district, Rajasthan"
        title="Plots in and around Khatu Shyam"
        subtitle={
          <>
            Khatu Shyam Ji draws pilgrims through the year, and the town around the temple is growing with it.
            People are buying land here for second homes, guesthouses, dharamshalas and to hold. A lot of it
            sells on faith and hype, so we check the records, the conversion and the approvals first.
          </>
        }
      >
        <Button href={TEL_HREF} variant="gold">
          Call us
        </Button>
        <Button
          href={whatsapp("Hi, I'm looking for plots near Khatu Shyam")}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlineLight"
        >
          Ask on WhatsApp
        </Button>
      </Hero>

      <CityListings city="Khatu Shyam" title="Land we have near Khatu Shyam right now" />

      {/* Where we work */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            Where we work around Khatu Shyam
          </h2>
          <p className="text-gray-700 mb-8 max-w-3xl">
            We stay close to the town and the main approaches, and we will tell you plainly which pockets are
            genuine investment and which are only priced on the crowd.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">The temple town</h3>
              <p className="text-gray-600 text-sm">
                The built-up area around the Khatu Shyam Ji temple, where guesthouses, dharamshalas and shops
                sit close to the footfall. Small parcels here carry a premium, so the land record and the
                approved use matter even more.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">The temple corridor &amp; new approach roads</h3>
              <p className="text-gray-600 text-sm">
                The belt along the widened approach and the temple development works the state has taken up.
                This is where most of the new plotting and second-home demand is going.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Ringas &amp; the Sikar road side</h3>
              <p className="text-gray-600 text-sm">
                Along the Sikar to Ringas axis, the main road and rail approach to Khatu. Larger parcels at lower
                rates, bought more to hold than to build on right away.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Farmland on the outskirts</h3>
              <p className="text-gray-600 text-sm">
                Agricultural land further out, for buyers who want acreage, a farm or a quiet retreat within
                reach of the temple. Here the conversion question is the first thing to settle.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* What we check */}
      <Section className="border-t border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            What we check before we recommend land
          </h2>
          <p className="text-gray-700 mb-8 max-w-3xl">
            Rajasthan has its own records and its own conversion rules, and a pilgrimage town pulls in a lot of
            hopeful sellers. This is what we go through before you put any money down.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Approval and layout</h3>
              <p className="text-gray-600 text-sm">
                Whether a plotted colony sits in an approved layout with the local town-planning or municipal
                sign-off, not a raw field cut into plots on paper.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Clear title</h3>
              <p className="text-gray-600 text-sm">
                We check the title and mutation in the Rajasthan land records, Apna Khata and the Jamabandi on
                e-Dharti, so you know the seller can actually sell.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Conversion from agricultural</h3>
              <p className="text-gray-600 text-sm">
                Whether farmland has been converted to residential or commercial use, and what a conversion
                would involve, since most land around Khatu is agricultural to begin with.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Why people are buying */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            Why people are buying in Khatu Shyam
          </h2>
          <ul className="content grid gap-3 text-gray-700">
            <li>
              Khatu Shyam Ji is one of Rajasthan&apos;s biggest pilgrimage draws, and the Phalgun Mela alone
              brings lakhs of visitors.
            </li>
            <li>
              The state has been widening the approach roads and developing the temple area, which lifts the
              land around it.
            </li>
            <li>
              Steady pilgrim footfall supports real demand for guesthouses, dharamshalas and shops, not just
              holiday homes.
            </li>
            <li>
              It sits within a few hours of Jaipur and on the Sikar road and rail line, so it is easy to reach
              and to let.
            </li>
            <li>
              Because so much here is priced on the crowd, a clean, converted and approved plot stands apart and
              holds value better.
            </li>
          </ul>
          <p className="text-sm text-gray-600 mt-6">
            We will give you the real rate for a specific pocket when you call, not a festival-season number.
          </p>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="border-t border-gray-200 bg-(--color-muted)">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Thinking of buying near Khatu Shyam?
          </h2>
          <p className="text-lg mb-8 text-gray-700">
            Tell us your budget and whether it is for a second home, a guesthouse or to hold, and we will
            shortlist a few and walk the site with you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button href={TEL_HREF}>Call us</Button>
            <Button
              href={whatsapp("Hi, I'm looking for plots near Khatu Shyam")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              Ask on WhatsApp
            </Button>
          </div>
          <p className="text-sm text-gray-600">
            Also buying in a temple town? See{" "}
            <a href="/plots-in-ayodhya" className="font-semibold text-(--color-navy) underline">
              plots in Ayodhya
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
