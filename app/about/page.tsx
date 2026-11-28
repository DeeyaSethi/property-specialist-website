import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "../(site)/components/ui/Section";
import Button from "../(site)/components/ui/Button";
import Badge from "../(site)/components/ui/Badge";
import { TEL_HREF, whatsapp } from "../lib/contact";

export const metadata: Metadata = {
  title: "About Manoj Sethi",
  description:
    "Manoj Sethi has worked in real estate since 2010, helping buyers find plots and farmland across Delhi NCR and Vrindavan, with the paperwork checked first.",
  alternates: { canonical: "/about" },
};

const WA = whatsapp("Hi Manoj, I'd like to talk about a plot");

export default function AboutPage() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Section bg="gradient" size="lg" width="wide" className="overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 flex justify-center lg:justify-start">
              <Badge>About Property Specialist</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-(--color-navy) leading-[1.08] mb-5">
              Manoj Sethi
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              I started in real estate in 2010, and I have spent the years since helping families and
              investors buy plots and farmland across Delhi NCR and Vrindavan. I would rather lose a sale than
              put you on the wrong piece of land.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button href={TEL_HREF}>Call us</Button>
              <Button href="#how-we-work" variant="secondary">
                How we work
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <Image
                src="/images/hero-investors.jpg"
                alt="Manoj Sethi, Property Specialist"
                fill
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-5 -right-4 sm:-right-5 bg-white rounded-2xl shadow-lg ring-1 ring-black/5 px-5 py-4 text-center">
              <div className="font-serif text-3xl font-bold text-(--color-navy) leading-none">16</div>
              <div className="text-sm text-gray-600 mt-1">Years in real estate</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Background */}
      <Section id="expertise" className="border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-6">Where the experience comes from</h2>
            <div className="text-left space-y-5">
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Manoj came to property after years in education and then financial services, 28 years of
                working life in total. That mix is the reason we read a loan file and a title deed with the
                same ease as the plot itself.
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Real estate became the full-time focus in 2010. Today the work is plots and farmland in
                Sonipat, Gurgaon and around Vrindavan, along with arranging the funding behind a purchase when
                a buyer or a builder needs it. Over those years we have closed more than &#8377;250 crore in
                deals, one honest transaction at a time.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="premium-card p-7 rounded-xl text-center">
              <div className="text-3xl font-bold text-(--color-navy) font-serif mb-2">16</div>
              <div className="text-gray-600 font-medium">Years in real estate</div>
            </div>
            <div className="premium-card p-7 rounded-xl text-center">
              <div className="text-3xl font-bold text-(--color-navy) font-serif mb-2">&#8377;250 Cr+</div>
              <div className="text-gray-600 font-medium">In deals closed</div>
            </div>
            <div className="premium-card p-7 rounded-xl text-center">
              <div className="text-3xl font-bold text-(--color-navy) font-serif mb-2">28</div>
              <div className="text-gray-600 font-medium">Years across education, finance and real estate</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Two sides of the same work */}
      <Section bg="muted" className="border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-5">
            Property and finance, under one roof
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
            Most people know us for land, but the firm has always had two sides. One is helping you find and
            buy the right plot. The other is the money behind it: a home loan or loan against property for a
            buyer, and larger project funding for builders and developers. Because both sit with the same
            person, a deal does not fall between two desks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/finance" className="font-semibold text-(--color-navy) hover:text-(--color-gold)">
              Home loans &amp; finance &rarr;
            </Link>
            <Link
              href="/project-finance"
              className="font-semibold text-(--color-navy) hover:text-(--color-gold)"
            >
              Project finance for builders &rarr;
            </Link>
          </div>
        </div>
      </Section>

      {/* How we work */}
      <Section id="how-we-work" className="bg-gradient-to-br from-(--color-navy) to-(--color-brand) text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">How we work</h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12">
            <blockquote className="text-xl md:text-2xl leading-relaxed font-medium text-white">
              &ldquo;My job is to tell you the truth about a plot before you buy it. I check the title, the
              approvals and who is really selling, and I come to the site with you. If a plot is not right
              for you, I will say so.&rdquo;
            </blockquote>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/30">
              <Image src="/images/manoj-sethi.jpg" alt="Manoj Sethi" fill sizes="48px" className="object-cover" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-white">Manoj Sethi</div>
              <div className="text-sm text-white/70">Property Specialist</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Why people work with us */}
      <Section className="border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy)">Why people work with us</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-5 premium-card p-6 rounded-xl">
              <div className="w-14 h-14 bg-(--color-navy) text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-(--color-navy) mb-2">An honest read on price</h3>
                <p className="text-gray-600 leading-relaxed">
                  We tell you what a plot is actually worth, not just what the seller is asking.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 premium-card p-6 rounded-xl">
              <div className="w-14 h-14 bg-(--color-navy) text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-(--color-navy) mb-2">We know these markets</h3>
                <p className="text-gray-600 leading-relaxed">
                  We have worked Sonipat, Gurgaon and Vrindavan for years, so we know which pockets hold value
                  and which ones to leave alone.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 premium-card p-6 rounded-xl">
              <div className="w-14 h-14 bg-(--color-navy) text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-(--color-navy) mb-2">Paperwork checked first</h3>
                <p className="text-gray-600 leading-relaxed">
                  We check the title, the mutation and the approvals before we recommend any plot, so there
                  are no surprises later.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 premium-card p-6 rounded-xl">
              <div className="w-14 h-14 bg-(--color-navy) text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-(--color-navy) mb-2">With you to the end</h3>
                <p className="text-gray-600 leading-relaxed">
                  We come to the site with you and stay involved through registry. You deal with us directly,
                  not a call centre.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Context band */}
      <Section bg="white" width="wide" className="border-t border-gray-200">
        <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden ring-1 ring-black/5">
          <Image
            src="/images/gurgaon-skyline.png"
            alt="Delhi NCR skyline, Gurgaon"
            fill
            sizes="(max-width: 768px) 90vw, 1100px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-(--color-navy)/85 via-(--color-navy)/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-lg md:text-2xl font-medium text-white max-w-2xl leading-snug">
              We work across Delhi NCR and Vrindavan, and we stay in the pockets we know well. That focus is
              what lets us tell you plainly which plot is worth your money and which one to pass on.
            </p>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section bg="muted" className="border-t border-gray-200">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-(--color-navy) mb-4">
            Let us talk about what you are looking for
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
            Tell us your budget and what the land is for, and we will point you in the right direction.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={TEL_HREF}>Call Manoj Sethi</Button>
            <Button href={WA} target="_blank" rel="noopener noreferrer" variant="secondary">
              WhatsApp us
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
