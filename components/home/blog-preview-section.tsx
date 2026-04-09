import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    category: "비자 정보",
    title: "2024년 E-7 비자 변경사항 총정리",
    excerpt: "올해 달라진 E-7 전문인력 비자 심사 기준과 준비 서류를 상세히 안내합니다.",
    date: "2024.03.15",
    slug: "e7-visa-2024-changes",
  },
  {
    id: 2,
    category: "법인설립",
    title: "외국인 투자법인 설립 가이드",
    excerpt: "외국인이 한국에서 법인을 설립하는 전체 과정과 필요 서류를 설명합니다.",
    date: "2024.03.10",
    slug: "foreign-investment-company-guide",
  },
  {
    id: 3,
    category: "체류자격",
    title: "F-5 영주권 취득 조건 완벽 분석",
    excerpt: "영주권 취득을 위한 자격 요건과 심사 포인트를 자세히 알아봅니다.",
    date: "2024.03.05",
    slug: "f5-permanent-residence-requirements",
  },
]

export function BlogPreviewSection() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              인사이트
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              최신 행정 정보
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              외국인 행정 관련 최신 정책과 유용한 정보를 제공합니다.
            </p>
          </div>
          <Button variant="outline" asChild className="shrink-0">
            <Link href="/blog">
              전체 글 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="group overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </div>
                </div>
                <CardTitle className="line-clamp-2 text-lg leading-snug transition-colors group-hover:text-primary">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </CardDescription>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  자세히 보기
                  <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
