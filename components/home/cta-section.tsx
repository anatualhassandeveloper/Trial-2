import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-charcoal-900">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #c4a962 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1e293b 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="section-padding relative">
        <div className="container-wide text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl font-semibold text-white lg:text-5xl">
              Ready to Find Your Dream Home?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
              Whether you&apos;re buying, selling, or investing, our expert team
              is here to guide you every step of the way.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button variant="gold" size="lg" asChild>
                <Link href="/contact">
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/properties">Browse Premium Homes</Link>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/contact">
                  <Phone className="h-4 w-4" />
                  Speak with an Agent
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
