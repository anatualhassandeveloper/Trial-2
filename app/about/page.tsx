import { FadeIn } from "@/components/motion/fade-in";
import { CTASection } from "@/components/home/cta-section";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { CONTACT, SITE_NAME } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About Us",
  description: `Learn about ${SITE_NAME} — a modern, trusted real estate brand focused on transparency and excellence.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="section-padding bg-charcoal-900 pt-32 text-white">
        <div className="container-wide">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
              About {SITE_NAME}
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-5xl font-semibold lg:text-6xl">
              Redefining the Real Estate Experience
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
              Founded on the principles of transparency, professionalism, and
              client-first service, Anatu Realty helps buyers, sellers, and
              investors navigate the real estate market with confidence.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide grid gap-16 lg:grid-cols-2">
          <FadeIn>
            <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
              Our Mission
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal-600">
              We believe finding a home should be an exciting, transparent, and
              empowering experience. Our mission is to combine cutting-edge
              technology with personalized, white-glove service to help every
              client achieve their real estate goals.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal-600">
              From first-time buyers to luxury property investors, we provide
              the expertise, market insights, and dedicated support needed to
              make informed decisions and secure exceptional outcomes.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
              Our Values
            </h2>
            <ul className="mt-4 space-y-4">
              {[
                "Transparency in every transaction",
                "Verified, quality listings",
                "Expert guidance at every step",
                "Personalized client relationships",
                "Innovation in property discovery",
              ].map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-3 text-charcoal-600"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                  {value}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <WhyChooseUs />

      <section className="section-padding bg-neutral-50">
        <div className="container-narrow text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
              Leadership
            </h2>
            <p className="mt-4 text-charcoal-600">
              Led by {CONTACT.name}, Anatu Realty is committed to building
              lasting relationships and delivering exceptional results for every
              client.
            </p>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
