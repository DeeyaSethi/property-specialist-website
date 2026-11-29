import type { Metadata } from "next";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Hero from "../(site)/components/ui/Hero";
import { TEL_HREF, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "Plots & Farmhouse Land in Delhi NCR",
  description:
    "Plots, farmland and farmhouse land across Delhi NCR, from Sonipat and Kundli to Gurgaon and the Greater Noida belt. We check approvals and clear title.",
  alternates: { canonical: "/plots-in-delhi-ncr" },
};

export default function PlotsInDelhiNcrPage() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Hero
        image="/images/DelhiNCRSkyline.jpg"
        imageAlt="Delhi NCR skyline and expressways"
        badge="Delhi NCR"
        title="Plots & farmhouse land across Delhi NCR"
        subtitle={
          <>
            One region, several very different markets: Sonipat and Kundli in the north, Gurgaon in the south,
            and the Greater Noida and Yamuna Expressway belt to the east. We help you pick the right one for
            your budget and your plan, and check the title and approvals before you pay.
          </>
        }
      >
        <Button href={TEL_HREF} variant="gold">
          Call us
        </Button>
        <Button
          href={whatsapp("Hi, I'm looking for plots in Delhi NCR")}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlineLight"
        >
          Ask on WhatsApp
        </Button>
      </Hero>

      {/* Where we work */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">Where we work in the NCR</h2>
          <p className="text-gray-700 mb-8 max-w-3xl">
            The NCR is not one market but several. We stay in the pockets we know well in each, so we can tell
            you honestly which one fits what you want to do with the land.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Sonipat &amp; Kundli</h3>
              <p className="text-gray-600 text-sm">
                The northern NCR along NH-44 and the KMP Expressway, from the Kundli border belt to the Rajiv
                Gandhi Education City around Ashoka University. Plots here still cost a fraction of Gurgaon,
                which suits first-time buyers and long-term holders. See our full page on{" "}
                <a href="/plots-in-sonipat" className="font-semibold text-(--color-navy) underline">
                  plots in Sonipat and Kundli
                </a>
                .
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Gurgaon (Gurugram)</h3>
              <p className="text-gray-600 text-sm">
                The plot and farmhouse side of Gurgaon, from New Gurgaon and the Dwarka Expressway sectors to
                the weekend farmhouse belt near Sohna. Rates swing sharply by sector and approval status, so the
                right pocket matters. See our full page on{" "}
                <a href="/plots-in-gurgaon" className="font-semibold text-(--color-navy) underline">
                  plots in Gurgaon
                </a>
                .
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Greater Noida &amp; Yamuna Expressway</h3>
              <p className="text-gray-600 text-sm">
                The eastern belt along the Yamuna Expressway, close to the new Noida International Airport at
                Jewar and the work planned around it. Land here is bought mostly to hold while the
                infrastructure comes in.
              </p>
            </div>
            <div className="premium-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-(--color-navy) mb-2">Delhi &amp; the farmhouse belt</h3>
              <p className="text-gray-600 text-sm">
                Within Delhi itself the work is mostly freehold plots and farmhouse land on the city&apos;s
                edges. We help you read what is approved, what is regularised and what to leave alone.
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
            A cheap plot with a messy title is not cheap. The NCR spans more than one state, so the paperwork is
            not the same everywhere, and this is what we go through before you put any money down.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Approval</h3>
              <p className="text-gray-600 text-sm">
                Whether a Haryana colony holds a DTCP licence or is HSVP, and whether a Noida or Greater Noida
                plot sits in an authority-approved layout, not an unauthorised one.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Clear title</h3>
              <p className="text-gray-600 text-sm">
                We trace the title and mutation on Jamabandi in Haryana and on Bhulekh UP across the state line,
                so you know the seller can actually sell.
              </p>
            </div>
            <div className="premium-card p-6 rounded-xl">
              <h3 className="font-bold text-(--color-navy) mb-2">Land use and access</h3>
              <p className="text-gray-600 text-sm">
                Whether the land is residential or still agricultural, what a conversion would involve, and the
                real road width, electricity and water on the ground.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Why people are buying */}
      <Section className="border-t border-gray-200 bg-(--color-muted)">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-3">
            Why people are buying across the NCR
          </h2>
          <ul className="content grid gap-3 text-gray-700">
            <li>
              Three expressways changed the map here: the KMP in the north, the Dwarka Expressway in the south,
              and the Yamuna Expressway to the east.
            </li>
            <li>The new Noida International Airport at Jewar is pulling demand along the whole eastern belt.</li>
            <li>Jobs stay concentrated in Gurgaon, which keeps steady demand for homes and plots across the region.</li>
            <li>
              Because each sub-market moves at its own pace, buying in the right one at the right time is where
              the real money is made or lost.
            </li>
          </ul>
          <p className="text-sm text-gray-600 mt-6">
            We will give you the real rate for a specific sector or belt when you call, not a headline number.
          </p>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="border-t border-gray-200 bg-(--color-muted)">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-(--color-navy)">
            Not sure which part of the NCR fits you?
          </h2>
          <p className="text-lg mb-8 text-gray-700">
            Tell us your budget and what the land is for, and we will point you to the right market and
            shortlist a few plots to see.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button href={TEL_HREF}>Call us</Button>
            <Button
              href={whatsapp("Hi, I'm looking for plots in Delhi NCR")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              Ask on WhatsApp
            </Button>
          </div>
          <p className="text-sm text-gray-600">
            Go straight to{" "}
            <a href="/plots-in-sonipat" className="font-semibold text-(--color-navy) underline">
              plots in Sonipat
            </a>
            ,{" "}
            <a href="/plots-in-gurgaon" className="font-semibold text-(--color-navy) underline">
              plots in Gurgaon
            </a>
            , or{" "}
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
