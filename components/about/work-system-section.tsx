import { MessageCircle, FileCheck, Shield, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const systems = [
  {
    icon: MessageCircle,
    title: "실시간 소통 시스템",
    description: "카카오톡, 이메일, 전화 등 다양한 채널을 통해 실시간으로 소통합니다. 진행 상황을 투명하게 공유하고, 궁금증이 생기면 언제든 문의하실 수 있습니다.",
    features: ["카카오톡 상담", "이메일 알림", "전화 상담"],
  },
  {
    icon: FileCheck,
    title: "디지털 서류 관리",
    description: "모든 서류는 디지털로 접수하고 관리합니다. 분실 위험 없이 안전하게 보관되며, 필요할 때 언제든 확인하실 수 있습니다.",
    features: ["온라인 서류 접수", "클라우드 보관", "실시간 상태 확인"],
  },
  {
    icon: Shield,
    title: "철저한 사전 검토",
    description: "신청 전 모든 서류와 자격 요건을 꼼꼼히 검토합니다. 99% 이상의 승인율은 철저한 사전 준비의 결과입니다.",
    features: ["서류 완결성 검토", "자격 요건 분석", "보완사항 안내"],
  },
  {
    icon: Clock,
    title: "신속한 업무 처리",
    description: "체계화된 프로세스로 빠르게 업무를 처리합니다. 평균 처리 기간을 최소화하여 고객의 소중한 시간을 절약해 드립니다.",
    features: ["당일 접수 원칙", "우선순위 관리", "신속 처리"],
  },
]

export function WorkSystemSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            업무 시스템
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            체계적인 업무 프로세스
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            효율적이고 투명한 시스템으로 최상의 서비스를 제공합니다.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {systems.map((system) => (
            <Card
              key={system.title}
              className="group border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <system.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{system.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {system.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {system.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
