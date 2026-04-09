import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { ProcessSection } from "@/components/home/process-section"
import { MetricsSection } from "@/components/home/metrics-section"
import { DifferentiatorSection } from "@/components/home/differentiator-section"
import { BlogPreviewSection } from "@/components/home/blog-preview-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <MetricsSection />
      <DifferentiatorSection />
      <BlogPreviewSection />
      <CTASection />
    </>
  )
}
