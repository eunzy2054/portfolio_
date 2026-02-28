"use client"

import { useEffect, useRef } from "react"

export function ThinkingSection() {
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
      id="thinking"
      className="scroll-mt-24 border-t border-border py-24 transition-all duration-700 ease-out lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
            접근 방식
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            어떻게 생각하는가
          </h2>

          <div className="mt-10 flex flex-col gap-8">
            <p className="text-lg leading-relaxed text-muted-foreground">
              모든 프로젝트는 같은 질문에서 시작합니다. 깨지지 않고 확장하려면 어떤 구조가 있어야 할까? 두 번째 버전, 열 번째 스프린트, 세 팀이 같은 컴포넌트를 사용해야 하는 그 순간을 위해 디자인합니다.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              협업 비용을 줄이는 것에 대해 생각합니다. 명확한 네이밍, 예측 가능한 패턴, 회의 없이도 이해할 수 있는 문서화. 디자인은 구축의 장벽을 높이는 것이 아니라 낮추어야 합니다.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              모호함도 디자인 문제입니다. 요구사항이 불명확할 때, 미지의 영역을 매핑하고, 구조화된 옵션을 제안하며, 대화를 전진시킵니다. 선택지가 보일 때 결정은 더 빨라집니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
