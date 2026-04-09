import { Metadata } from "next"
import { BlogHero } from "@/components/blog/blog-hero"
import { FeaturedPost } from "@/components/blog/featured-post"
import { BlogGrid } from "@/components/blog/blog-grid"
import { NewsletterSection } from "@/components/blog/newsletter-section"

export const metadata: Metadata = {
  title: "블로그 | 금빛행정사사무소",
  description: "외국인 행정 관련 최신 정책, 비자 정보, 체류허가 가이드 등 유용한 정보를 제공합니다.",
}

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <FeaturedPost />
      <BlogGrid />
      <NewsletterSection />
    </>
  )
}
