"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, Clock, Send } from "lucide-react"
import { useState } from "react"

export function CTASection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.")
    setFormData({ name: "", phone: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left - Info */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              상담 신청
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              무료 상담을 통해<br />
              최적의 솔루션을 찾아드립니다
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              복잡한 행정 절차, 혼자 고민하지 마세요. 
              전문 행정사가 직접 상담하여 가장 효율적인 방법을 안내해 드립니다.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">전화 상담</h3>
                  <p className="mt-1 text-muted-foreground">010-6562-0710</p>
                  <p className="text-sm text-muted-foreground">평일 09:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">이메일 문의</h3>
                  <p className="mt-1 text-muted-foreground">opkim1876@gmail.com</p>
                  <p className="text-sm text-muted-foreground">24시간 접수 가능</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">빠른 응답</h3>
                  <p className="mt-1 text-muted-foreground">평균 2시간 이내 회신</p>
                  <p className="text-sm text-muted-foreground">긴급 건 우선 처리</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-foreground">온라인 상담 신청</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              아래 양식을 작성해 주시면 빠르게 연락드리겠습니다.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground">
                  이름 *
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  placeholder="홍길동"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  연락처 *
                </label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  placeholder="010-1234-5678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  문의 내용 *
                </label>
                <Textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="문의하실 내용을 간략히 적어주세요. (비자 종류, 현재 상황 등)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1.5 resize-none"
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                상담 신청하기
                <Send className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                제출하신 정보는 상담 목적으로만 사용되며, 개인정보 보호법에 따라 안전하게 관리됩니다.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
