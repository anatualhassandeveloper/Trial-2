import Link from "next/link";
import { ArrowRight, BarChart3, Camera, Megaphone } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/home/cta-section";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Sell Your Home",
  description:
    `Maximize your property value with expert marketing, staging, and negotiation from ${SITE_NAME}.`,
  path: "/sell",
});

const SERVICES = [
  {
    icon: BarChart3,
    title: "Market Analysis",
    desc: "Data-driven pricing strategy to maximize your return",
  },
  {
    icon: Camera,
    title: "Premium Marketing",
    desc: "Professional photography, virtual tours, and targeted advertising",
  },
  {
    icon: Megaphone,
    title: "Global Exposure",
    desc: "Your listing showcased to qualified buyers worldwide",
  },
];

export default function SellPage() {
  return (
    <>
      <section className="section-padding bg-navy-900 pt-32 text-white">
        <div className="container-wide">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
              Sell With {SITE_NAME}
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-5xl font-semibold lg:text-6xl">
              Achieve the Best Price for Your Property
            </h1>
            <p className="mt-4 max-w-xl text-lg text-neutral-300">
              Our proven marketing strategies and expert negotiation deliver
              exceptional results for sellers at every price point.
            </p>
            <Button variant="gold" size="lg" className="mt-8" asChild>
              <Link href="/contact">
                Get a Free Valuation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="rounded-sm border border-neutral-200 p-8 transition-shadow hover:shadow-lg"
              >
                <s.icon className="h-8 w-8 text-gold-500" />
                <h3 className="mt-4 font-serif text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-charcoal-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
