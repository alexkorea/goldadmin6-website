import Link from "next/link"
import { Zap, Mail, Phone, MapPin } from "lucide-react"

const navigation = {
  main: [
    { name: "홈", href: "/" },
    { name: "사무소소개", href: "/about" },
    { name: "블로그", href: "/blog" },
  ],
  services: [
    { name: "비자(D-8, F-2, F-4)", href: "/#services" },
    { name: "외국인 사범", href: "/#services" },
    { name: "조달(국가계약법)", href: "/#services" },
    { name: "법인설립", href: "/#services" },
    { name: "인허가 대리", href: "/#services" },
    { name: "기업인증(ISO)", href: "/#services" },
    { name: "국가유공자 등록", href: "/#services" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-foreground">금빛행정</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              복잡한 행정 문제,<br />
              금빛행정사가 명쾌한 해답을 찾아드립니다.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">페이지</h3>
            <ul className="mt-4 space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">서비스</h3>
            <ul className="mt-4 space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">연락처</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>010-6562-0710</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>opkim1876@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>서울시 중구 퇴계로 324<br />성우빌딩 3층</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} 금빛행정사사무소. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
