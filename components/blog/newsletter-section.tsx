"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Send } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Newsletter subscription:", email)
    alert("뉴스레터 구독이 완료되었습니다!")
    setEmail("")
  }

  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Mail className="h-7 w-7" />
          </div>

          <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
            최신 행정 정보를 받아보세요
          </h2>
          <p className="mt-3 text-muted-foreground">
            비자 정책 변경, 새로운 가이드 등 유용한 정보를 이메일로 전해드립니다.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-2">
            <Input
              type="email"
              required
              placeholder="이메일 주소를 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 text-base"
            />
            <Button type="submit" size="lg" className="h-12">
              구독하기
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            구독은 언제든지 취소할 수 있습니다. 스팸 메일은 보내지 않습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
