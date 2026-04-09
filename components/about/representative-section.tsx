import { Award, BookOpen, Briefcase } from "lucide-react"

const credentials = [
  {
    icon: Award,
    title: "행정사 자격",
    items: ["행정사 국가자격 취득 (2012)", "외국인 출입국 전문 행정사"],
  },
  {
    icon: BookOpen,
    title: "학력 및 교육",
    items: ["행정학 전공", "출입국관리사무소 실무 교육 이수"],
  },
  {
    icon: Briefcase,
    title: "주요 경력",
    items: ["前 법무법인 외국인 업무팀", "대기업 외국인 인력 자문"],
  },
]

export function RepresentativeSection() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left - Photo placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/ceo-photo.jpg"
                alt="김호순 대표 행정사"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 h-48 w-48 rounded-2xl border border-primary/20 -z-10" />
          </div>

          {/* Right - Info */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              대표 소개
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              김호순 대표 행정사
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              &quot;복잡한 행정 문제, 금빛행정사가 명쾌한 해답을 찾아드립니다.&quot;
            </p>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              비자(D-8, F-2, F-4), 외국인 사범, 조달(국가계약법), 법인설립,
              인허가 대리, 기업인증(ISO), 국가유공자 등록 등 폭넓은 행정 업무를
              전문적으로 수행해 왔습니다. 풍부한 경험과 전문성을 바탕으로
              금빛행정사사무소를 설립했습니다.
            </p>

            <div className="mt-10 space-y-6">
              {credentials.map((cred) => (
                <div key={cred.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <cred.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{cred.title}</h3>
                    <ul className="mt-1 space-y-0.5">
                      {cred.items.map((item) => (
                        <li key={item} className="text-sm text-muted-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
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
