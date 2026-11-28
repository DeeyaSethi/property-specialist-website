import type { Metadata } from "next";
import Section from "../(site)/components/ui/Section";
import Badge from "../(site)/components/ui/Badge";
import Button from "../(site)/components/ui/Button";
import ContactForm from "../(site)/components/ContactForm";
import { TEL_HREF, PHONE_DISPLAY_FULL, EMAIL, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Property Specialist about buying a plot, a home loan or project funding. Call or WhatsApp 99100 70102, every day 9 AM to 7 PM.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <main className="font-sans">
      <Section bg="gradient" size="lg">
        <div className="max-w-3xl">
          <div className="mb-6">
            <Badge>Get in touch</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-(--color-navy) leading-[1.1] mb-4">
            Contact us
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Whether you are buying land, arranging a home loan, or funding a project, tell us what you need
            and we will get back to you quickly. We answer the phone every day, 9 AM to 7 PM.
          </p>
        </div>
      </Section>

      <Section bg="white">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold text-(--color-navy) mb-5">Send us a message</h2>
            <ContactForm />
          </div>
          <div>
            <div className="premium-card rounded-2xl p-7">
              <h2 className="text-2xl font-bold text-(--color-navy) mb-5">Reach us directly</h2>
              <ul className="space-y-4">
                <li>
                  <div className="text-sm text-gray-500">Call or WhatsApp</div>
                  <a
                    href={TEL_HREF}
                    className="text-lg font-semibold text-(--color-navy) hover:text-(--color-gold)"
                  >
                    {PHONE_DISPLAY_FULL}
                  </a>
                </li>
                <li>
                  <div className="text-sm text-gray-500">Email</div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-semibold text-(--color-navy) hover:text-(--color-gold) break-all"
                  >
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <div className="text-sm text-gray-500">Office</div>
                  <div className="text-gray-700">
                    Cottage No 13 A, Balraj Khanna Marg, near Shadipur Metro Station, Patel Nagar, New Delhi
                  </div>
                </li>
                <li>
                  <div className="text-sm text-gray-500">Hours</div>
                  <div className="text-gray-700">Open every day, 9 AM to 7 PM</div>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <Button href={TEL_HREF}>Call now</Button>
                <Button
                  href={whatsapp("Hi, I'd like to get in touch")}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  WhatsApp us
                </Button>
              </div>
              <p className="mt-6 text-sm text-gray-500">
                In real estate since 2010, with &#8377;250 crore+ in deals closed across Sonipat, Gurgaon and
                Vrindavan.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
