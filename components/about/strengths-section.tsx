import { Target, Lightbulb, Heart, TrendingUp } from "lucide-react"

const strengths = [
  {
    icon: Target,
    title: "높은 전문성",
    description: "외국인 행정 업무에 특화된 전문 인력이 각 분야별로 최적의 솔루션을 제공합니다.",
    stat: "99.2%",
    statLabel: "업무 승인율",
  },
  {
    icon: Lightbulb,
    title: "디지털 혁신",
    description: "최신 디지털 기술을 활용하여 기존 행정사무소 대비 30% 이상 빠른 처리 속도를 실현합니다.",
    stat: "30%",
    statLabel: "빠른 처리",
  },
  {
    icon: Heart,
    title: "고객 중심 서비스",
    description: "고객의 상황에 맞춤화된 서비스와 전담 상담사 배정으로 일관된 경험을 제공합니다.",
    stat: "4.9",
    statLabel: "고객 평점",
  },
  {
    icon: TrendingUp,
    title: "투명한 비용",
    description: "숨겨진 비용 없이 사전에 모든 비용을 명확히 안내드리며, 합리적인 수수료를 책정합니다.",
    stat: "0",
    statLabel: "추가 비용",
  },
]

export function StrengthsSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="strengths-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#strengths-grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
            금빛행정의 핵심 강점
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 text-balance">
            경험과 기술이 만들어내는 차별화된 서비스
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength) => (
            <div
              key={strength.title}
              className="group rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 text-center backdrop-blur-sm transition-all hover:bg-primary-foreground/10"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-foreground/10 text-primary-foreground">
                <strength.icon className="h-7 w-7" />
              </div>
              <div className="text-3xl font-bold text-primary-foreground">{strength.stat}</div>
              <div className="mt-1 text-xs text-primary-foreground/60">{strength.statLabel}</div>
              <h3 className="mt-4 font-semibold text-primary-foreground">{strength.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/70 leading-relaxed">
                {strength.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
