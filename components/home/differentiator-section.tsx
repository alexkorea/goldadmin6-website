import { Cpu, Globe, Headphones, ShieldCheck, Zap, Users } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "디지털 우선 프로세스",
    description: "모든 서류 접수와 진행 상황 확인을 온라인으로 처리합니다. 방문 없이도 업무를 진행할 수 있습니다.",
  },
  {
    icon: Zap,
    title: "신속한 업무 처리",
    description: "체계화된 시스템과 풍부한 경험으로 일반 사무소 대비 평균 30% 빠른 처리 속도를 제공합니다.",
  },
  {
    icon: Globe,
    title: "다국어 지원",
    description: "한국어, 영어, 중국어로 상담이 가능합니다. 외국인 고객도 편리하게 서비스를 이용하실 수 있습니다.",
  },
  {
    icon: Headphones,
    title: "실시간 소통",
    description: "카카오톡, 이메일, 전화 등 다양한 채널로 실시간 진행 상황을 공유하고 궁금증을 해결합니다.",
  },
  {
    icon: ShieldCheck,
    title: "투명한 비용",
    description: "숨겨진 비용 없이 모든 수수료를 사전에 명확하게 안내드립니다. 추가 비용 걱정이 없습니다.",
  },
  {
    icon: Users,
    title: "전담 상담사 배정",
    description: "접수부터 완료까지 한 명의 전담 상담사가 책임지고 관리합니다. 일관된 서비스를 받으실 수 있습니다.",
  },
]

export function DifferentiatorSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            차별화 포인트
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            금빛행정의 차별화 포인트
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            전통적인 행정사무소의 전문성에 디지털 효율성을 더했습니다.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="group relative">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
