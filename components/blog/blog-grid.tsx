import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    category: "비자 정보",
    title: "E-7 전문인력 비자 2024년 변경사항",
    excerpt: "올해 달라진 E-7 비자 심사 기준과 필요 서류를 상세히 안내합니다. 점수제 변경 사항과 대비 방법을 확인하세요.",
    date: "2024.03.15",
    readTime: "5분",
    slug: "e7-visa-2024-changes",
  },
  {
    id: 2,
    category: "법인설립",
    title: "외국인 투자법인 설립 완벽 가이드",
    excerpt: "외국인이 한국에서 법인을 설립하는 전체 과정을 단계별로 설명합니다. 필요 서류와 예상 소요 기간을 확인하세요.",
    date: "2024.03.10",
    readTime: "8분",
    slug: "foreign-investment-company-guide",
  },
  {
    id: 3,
    category: "체류자격",
    title: "F-5 영주권 취득 조건 완벽 분석",
    excerpt: "영주권 취득을 위한 자격 요건과 심사 포인트를 자세히 알아봅니다. 준비 서류와 예상 기간을 안내합니다.",
    date: "2024.03.05",
    readTime: "7분",
    slug: "f5-permanent-residence-requirements",
  },
  {
    id: 4,
    category: "가이드",
    title: "체류기간 연장 신청 방법 총정리",
    excerpt: "체류기간 연장 신청에 필요한 서류와 절차를 안내합니다. 온라인 신청 방법과 주의사항을 확인하세요.",
    date: "2024.02.28",
    readTime: "6분",
    slug: "stay-extension-guide",
  },
  {
    id: 5,
    category: "정책 안내",
    title: "외국인근로자 고용허가제 개편 안내",
    excerpt: "2024년 고용허가제 변경 사항과 기업이 알아야 할 주요 내용을 정리했습니다.",
    date: "2024.02.20",
    readTime: "5분",
    slug: "employment-permit-system-changes",
  },
  {
    id: 6,
    category: "비자 정보",
    title: "D-8 투자비자 신청 조건과 절차",
    excerpt: "투자비자 취득을 위한 최소 투자금액, 필요 서류, 심사 과정을 상세히 설명합니다.",
    date: "2024.02.15",
    readTime: "6분",
    slug: "d8-investor-visa-requirements",
  },
  {
    id: 7,
    category: "가이드",
    title: "외국인등록증 발급 및 갱신 안내",
    excerpt: "외국인등록증 발급 절차와 갱신 방법, 분실 시 대처 방법을 안내합니다.",
    date: "2024.02.10",
    readTime: "4분",
    slug: "alien-registration-card-guide",
  },
  {
    id: 8,
    category: "체류자격",
    title: "F-2 거주자격 점수제 완벽 해설",
    excerpt: "F-2 비자 점수제 산정 기준과 점수를 높이는 방법을 자세히 분석합니다.",
    date: "2024.02.05",
    readTime: "7분",
    slug: "f2-residence-visa-point-system",
  },
  {
    id: 9,
    category: "법인설립",
    title: "외국 법인 지사 설치 절차 안내",
    excerpt: "외국 법인이 한국에 지사를 설치하는 방법과 필요 서류를 설명합니다.",
    date: "2024.01.30",
    readTime: "5분",
    slug: "foreign-company-branch-setup",
  },
]

export function BlogGrid() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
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

        {/* Load more */}
        <div className="mt-12 text-center">
          <button className="rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
            더 보기
          </button>
        </div>
      </div>
    </section>
  )
}
