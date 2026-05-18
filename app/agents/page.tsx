import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/home/cta-section";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";
import { getAgents } from "@/services/agents";

export const metadata = createMetadata({
  title: "Our Agents",
  description:
    `Meet the expert agents at ${SITE_NAME} dedicated to your real estate success.`,
  path: "/agents",
});

export default async function AgentsPage() {
  const agents = await getAgents();

  return (
    <>
      <section className="section-padding bg-neutral-50 pt-32">
        <div className="container-wide text-center">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
              Our Team
            </p>
            <h1 className="mt-2 font-serif text-5xl font-semibold text-charcoal-900">
              Expert Agents, Exceptional Results
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-charcoal-600">
              Our team brings deep market knowledge, unwavering integrity, and
              a commitment to delivering outstanding outcomes for every client.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <StaggerContainer className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent) => (
              <StaggerItem key={agent.id}>
                <div className="group overflow-hidden rounded-sm border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={agent.avatar_url}
                      alt={agent.full_name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                      {agent.full_name}
                    </h2>
                    <p className="mt-1 text-sm text-gold-600">
                      {agent.specialization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-600 line-clamp-3">
                      {agent.bio}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-neutral-400">
                      <span>{agent.experience_years} yrs exp</span>
                      {agent.properties_sold && (
                        <span>{agent.properties_sold} sold</span>
                      )}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-1" asChild>
                        <Link href={`/contact?agent=${agent.id}`}>
                          <Mail className="h-3 w-3" />
                          Contact
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={`tel:${agent.phone}`} aria-label={`Call ${agent.full_name}`}>
                          <Phone className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
