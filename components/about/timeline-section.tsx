const milestones = [
  {
    year: "2014",
    title: "사무소 설립",
    description: "서울 중구에서 금빛행정사사무소를 설립하고 행정 전문 서비스를 시작했습니다.",
  },
  {
    year: "2016",
    title: "디지털 시스템 도입",
    description: "온라인 서류 접수 및 실시간 진행 상황 공유 시스템을 도입하여 서비스 품질을 향상시켰습니다.",
  },
  {
    year: "2018",
    title: "1,000건 처리 달성",
    description: "비자, 체류허가, 법인설립 등 누적 1,000건 이상의 업무를 성공적으로 처리했습니다.",
  },
  {
    year: "2020",
    title: "비대면 서비스 강화",
    description: "코로나19 대응으로 100% 비대면 업무 처리 시스템을 구축하여 고객 편의를 높였습니다.",
  },
  {
    year: "2022",
    title: "2,000건 처리 돌파",
    description: "누적 2,000건 이상의 업무 처리와 함께 99% 이상의 승인율을 기록했습니다.",
  },
  {
    year: "2024",
    title: "AI 상담 시스템 도입",
    description: "AI 기반 초기 상담 시스템을 도입하여 24시간 신속한 응대가 가능해졌습니다.",
  },
]

export function TimelineSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            연혁
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            금빛행정의 발자취
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            지난 10년간 꾸준히 성장하며 신뢰를 쌓아왔습니다.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Year indicator */}
                  <div className="absolute left-8 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground md:left-1/2 md:-translate-x-1/2">
                    <span className="sr-only">{milestone.year}</span>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-20 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                      index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"
                    }`}
                  >
                    <div className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-lg">
                      <div className="mb-2 inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-sm font-semibold text-primary">
                        {milestone.year}
                      </div>
                      <h3 className="font-semibold text-foreground">{milestone.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
