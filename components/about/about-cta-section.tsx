import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function AboutCTASection() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-10 text-center shadow-lg sm:p-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            전문가와 함께<br />
            최적의 솔루션을 찾아보세요
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground leading-relaxed">
            복잡한 행정 절차, 혼자 고민하지 마세요. 
            경험 많은 전문가가 가장 효율적인 방법을 안내해 드립니다.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/#contact">
                무료 상담 신청
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:010-6562-0710">
                <Phone className="mr-2 h-4 w-4" />
                010-6562-0710
              </a>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            평일 09:00 - 18:00 / 주말 및 공휴일 휴무
          </p>
        </div>
      </div>
    </section>
  )
}
