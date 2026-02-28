"use client"

import { useEffect, useRef } from "react"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (el) {
      el.classList.add("opacity-0", "translate-y-6")
      requestAnimationFrame(() => {
        el.classList.remove("opacity-0", "translate-y-6")
        el.classList.add("opacity-100", "translate-y-0")
      })
    }
  }, [])

  const scrollToProjects = () => {
    const el = document.querySelector("#projects")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToAbout = () => {
    const el = document.querySelector("#about")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen items-center transition-all duration-700 ease-out"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
            UI/UX 디자이너
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
            안녕하세요
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
            빠른 프로덕션 환경에서 브랜드 일관성을 유지하는 확장 가능한 UI 시스템과 운영 구조를 디자인합니다.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={scrollToProjects}
              className="inline-flex items-center rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              프로젝트 보기
            </button>
            <button
              onClick={scrollToAbout}
              className="inline-flex items-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              소개
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex items-center gap-2 text-muted-foreground">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          <span className="text-xs tracking-wide uppercase">스크롤</span>
        </div>
      </div>
    </section>
  )
}
