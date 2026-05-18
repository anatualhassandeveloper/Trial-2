import {
  Award,
  CheckCircle,
  Heart,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { WHY_CHOOSE_US, SITE_NAME } from "@/lib/constants";

const iconMap = {
  Award,
  Shield,
  CheckCircle,
  Users,
  Heart,
  Zap,
};

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-charcoal-900 text-white">
      <div className="container-wide">
        <FadeIn className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
            Why {SITE_NAME}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold lg:text-5xl">
            Built on Trust, Driven by Excellence
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-300">
            We combine modern technology with personalized service to deliver
            an exceptional real estate experience.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <StaggerItem
                key={item.title}
                className="group rounded-sm border border-neutral-800 p-8 transition-colors hover:border-gold-500/30 hover:bg-charcoal-800/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-gold-500/10 text-gold-400 transition-colors group-hover:bg-gold-500/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
