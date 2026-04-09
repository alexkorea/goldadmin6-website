import Link from "next/link"
import { ArrowRight, Calendar, Clock, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const featuredPost = {
  id: 1,
  category: "정책 안내",
  title: "2024년 외국인 정책 변경사항 총정리: 비자, 체류, 취업까지",
  excerpt: "올해 변경된 외국인 관련 주요 정책을 비자 종류별로 상세히 분석합니다. E-7, D-8, F-2 등 주요 비자의 심사 기준 변화와 신규 도입된 제도, 체류허가 절차의 간소화 내용을 확인하세요.",
  date: "2024.03.20",
  readTime: "10분",
  slug: "2024-foreigner-policy-changes",
}

export function FeaturedPost() {
  return (
    <section className="bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left - Content */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <Star className="h-3 w-3" />
                  추천 글
                </span>
                <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
                  {featuredPost.category}
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl leading-snug text-balance">
                <Link href={`/blog/${featuredPost.slug}`} className="hover:text-primary transition-colors">
                  {featuredPost.title}
                </Link>
              </h2>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {featuredPost.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {featuredPost.readTime} 읽기
                </div>
              </div>

              <div className="mt-8">
                <Button asChild>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    자세히 보기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 p-8">
                  {["E-7", "D-8", "F-2", "F-5"].map((visa) => (
                    <div
                      key={visa}
                      className="flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/20 bg-background/80 text-xl font-bold text-primary backdrop-blur-sm"
                    >
                      {visa}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
