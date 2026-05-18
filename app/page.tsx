import { AgentsSection } from "@/components/home/agents-section";
import { BlogPreview } from "@/components/home/blog-preview";
import { CTASection } from "@/components/home/cta-section";
import { FeaturedProperties } from "@/components/home/featured-properties";
import { HeroSection } from "@/components/home/hero-section";
import { LuxuryShowcase } from "@/components/home/luxury-showcase";
import { SmartSearchSection } from "@/components/home/smart-search-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { getAgents } from "@/services/agents";
import { getBlogPosts } from "@/services/blog";
import {
  getFeaturedProperties,
  getLuxuryProperties,
} from "@/services/properties";

export default async function HomePage() {
  const [featured, luxury, agents, blogPosts] = await Promise.all([
    getFeaturedProperties(4),
    getLuxuryProperties(3),
    getAgents(),
    getBlogPosts(4),
  ]);

  return (
    <>
      <HeroSection />
      <FeaturedProperties properties={featured} />
      <SmartSearchSection />
      <WhyChooseUs />
      <LuxuryShowcase properties={luxury} />
      <AgentsSection agents={agents} />
      <TestimonialsSection />
      <BlogPreview posts={blogPosts} />
      <CTASection />
    </>
  );
}
