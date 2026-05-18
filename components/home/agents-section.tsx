import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/types";

interface AgentsSectionProps {
  agents: Agent[];
}

export function AgentsSection({ agents }: AgentsSectionProps) {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-wide">
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
              Our Team
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
              Meet Our Agents
            </h2>
            <p className="mt-3 max-w-lg text-charcoal-600">
              Experienced professionals dedicated to guiding you through every
              step of your real estate journey.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/agents">
              View All Agents
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {agents.slice(0, 4).map((agent) => (
            <StaggerItem key={agent.id}>
              <div className="group text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-sm">
                  <Image
                    src={agent.avatar_url}
                    alt={agent.full_name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="280px"
                  />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal-900">
                  {agent.full_name}
                </h3>
                <p className="mt-1 text-sm text-gold-600">{agent.specialization}</p>
                <p className="mt-2 text-xs text-neutral-400">
                  {agent.experience_years} years experience
                  {agent.properties_sold
                    ? ` · ${agent.properties_sold} properties sold`
                    : ""}
                </p>
                <Button variant="ghost" size="sm" className="mt-4 gap-2" asChild>
                  <Link href={`/contact?agent=${agent.id}`}>
                    <Mail className="h-4 w-4" />
                    Contact
                  </Link>
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
