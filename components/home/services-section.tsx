import { FileText, Building2, Users, Plane, Briefcase, Shield, Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Plane,
    title: "비자 서비스",
    description: "투자비자, 거주비자, 재외동포비자 등 전문 비자 신청 및 연장 업무를 지원합니다.",
    features: ["D-8 투자비자", "F-2 거주비자", "F-4 재외동포비자"],
  },
  {
    icon: Shield,
    title: "외국인 사범",
    description: "출입국관리법 위반, 불법체류 등 외국인 사범 관련 행정 업무를 전문적으로 처리합니다.",
    features: ["출입국 위반 대응", "체류자격 회복", "출국유예 신청"],
  },
  {
    icon: Briefcase,
    title: "조달(국가계약법)",
    description: "국가계약법 기반 조달 입찰, 계약 관련 행정 절차를 전문적으로 대행합니다.",
    features: ["나라장터 입찰", "조달계약 지원", "실적증명 발급"],
  },
  {
    icon: Building2,
    title: "법인설립",
    description: "법인 설립부터 사업자등록까지 원스톱 서비스를 제공합니다.",
    features: ["법인설립 등기", "사업자등록", "정관 작성"],
  },
  {
    icon: FileText,
    title: "인허가 대리",
    description: "각종 인허가 취득 및 변경 신고 등 행정 절차를 대리합니다.",
    features: ["영업허가 신청", "인허가 변경", "신고·등록 대행"],
  },
  {
    icon: Users,
    title: "기업인증(ISO)",
    description: "ISO 등 기업인증 취득을 위한 행정 절차와 서류 준비를 지원합니다.",
    features: ["ISO 인증 지원", "기업부설연구소", "벤처기업 인증"],
  },
  {
    icon: Award,
    title: "국가유공자 등록",
    description: "국가유공자 등록 및 보훈 관련 행정 절차를 전문적으로 지원합니다.",
    features: ["유공자 등록 신청", "보훈급여 신청", "유족 등록"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            서비스 안내
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            전문 행정 서비스 영역
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            외국인 관련 행정 업무의 모든 영역을 전문적으로 지원합니다.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
