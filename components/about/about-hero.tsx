export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute left-0 bottom-0 translate-y-1/4 -translate-x-1/4 h-[300px] w-[300px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <span className="text-sm font-medium text-primary">사무소소개</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            디지털 시대의<br />
            <span className="text-primary">차세대 행정 서비스</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
            금빛행정사사무소는 비자, 외국인 사범, 조달, 법인설립, 인허가, 기업인증,
            국가유공자 등록 등 폭넓은 행정 업무를 전문적으로 수행합니다.
            복잡한 행정 문제에 명쾌한 해답을 찾아드립니다.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-8">
            {[
              { value: "2014", label: "설립 연도" },
              { value: "10+", label: "전문 인력" },
              { value: "2,500+", label: "처리 실적" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
