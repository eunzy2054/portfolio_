"use client"

import { useEffect, useRef } from "react"
import { Mail, Linkedin } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0")
          el.classList.remove("opacity-0", "translate-y-8")
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )

    el.classList.add("opacity-0", "translate-y-8")
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="scroll-mt-24 border-t border-border py-24 transition-all duration-700 ease-out lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-lg text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
            연락처
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            함께 일해요
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            협업과 프로덕트 중심 팀에 열려 있습니다. 의미 있는 것을 만들고 계시다면, 이야기를 듣고 싶습니다.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              이메일 보내기
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Linkedin className="h-4 w-4" />
              링크드인
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
