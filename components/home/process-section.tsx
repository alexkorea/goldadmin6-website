"use client"

import { MessageSquare, FileSearch, Send, CheckCircle, ArrowRight } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: MessageSquare,
    title: "상담 신청",
    description: "온라인 또는 전화로 간편하게 상담을 신청합니다. 24시간 내 전문 상담사가 연락드립니다.",
  },
  {
    step: "02",
    icon: FileSearch,
    title: "서류 검토",
    description: "필요한 서류 목록을 안내드리고, 디지털로 서류를 접수받아 빠르게 검토합니다.",
  },
  {
    step: "03",
    icon: Send,
    title: "신청 접수",
    description: "검토가 완료되면 관할 기관에 신청서를 접수하고, 진행 상황을 실시간으로 공유합니다.",
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "완료 안내",
    description: "업무 완료 후 결과물을 전달드리고, 향후 일정 및 주의사항을 안내해 드립니다.",
  },
]

export function ProcessSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent-foreground">
            업무 프로세스
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            금빛행정 업무 프로세스
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            복잡한 행정 절차를 명확하고 체계적인 4단계로 처리합니다.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connection line for desktop */}
                {index < steps.length - 1 && (
                  <div className="absolute top-12 left-full z-10 hidden h-0.5 w-full bg-gradient-to-r from-primary/40 to-primary/10 lg:block" />
                )}
                
                <div className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg">
                  {/* Step number */}
                  <div className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="mb-4 mt-2 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <item.icon className="h-7 w-7" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile arrow indicators */}
          <div className="mt-8 flex justify-center lg:hidden">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>순차적으로 진행됩니다</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
