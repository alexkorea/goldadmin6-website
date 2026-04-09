"use client"

import { TrendingUp, Clock, ThumbsUp, Award } from "lucide-react"

const metrics = [
  {
    icon: TrendingUp,
    value: "99.2%",
    label: "승인율",
    description: "철저한 사전 검토로 높은 승인율 달성",
  },
  {
    icon: Clock,
    value: "2시간",
    label: "평균 응답 시간",
    description: "신속한 커뮤니케이션으로 시간 절약",
  },
  {
    icon: ThumbsUp,
    value: "4.9/5.0",
    label: "고객 평점",
    description: "실제 고객 후기 기반 평균 평점",
  },
  {
    icon: Award,
    value: "10년+",
    label: "전문 경력",
    description: "풍부한 경험으로 최적의 솔루션 제시",
  },
]

export function MetricsSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
            숫자로 보는 금빛행정
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 text-balance">
            데이터 기반의 투명한 성과 지표를 공개합니다.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="group rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 text-center backdrop-blur-sm transition-all hover:bg-primary-foreground/10"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-foreground/10 text-primary-foreground transition-transform group-hover:scale-110">
                <metric.icon className="h-7 w-7" />
              </div>
              <div className="text-4xl font-bold text-primary-foreground">{metric.value}</div>
              <div className="mt-1 text-sm font-medium text-primary-foreground/90">{metric.label}</div>
              <p className="mt-2 text-xs text-primary-foreground/60">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
