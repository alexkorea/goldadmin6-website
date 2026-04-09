import { Metadata } from "next"
import { AboutHero } from "@/components/about/about-hero"
import { RepresentativeSection } from "@/components/about/representative-section"
import { WorkSystemSection } from "@/components/about/work-system-section"
import { StrengthsSection } from "@/components/about/strengths-section"
import { TimelineSection } from "@/components/about/timeline-section"
import { AboutCTASection } from "@/components/about/about-cta-section"

export const metadata: Metadata = {
  title: "사무소소개 | 금빛행정사사무소",
  description: "금빛행정사사무소는 비자, 조달, 인허가, 기업인증 등 폭넓은 행정 업무를 전문적으로 수행합니다.",
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <RepresentativeSection />
      <WorkSystemSection />
      <StrengthsSection />
      <TimelineSection />
      <AboutCTASection />
    </>
  )
}
