"use client"

import { useEffect, useRef } from "react"

const principles = [
  {
    title: "비주얼보다 구조 우선",
    description:
      "심미적 요소에 들어가기 전에 정보 구조와 인터랙션 패턴을 먼저 수립합니다.",
  },
  {
    title: "일회성 솔루션보다 시스템",
    description:
      "모든 디자인 결정은 제품과 함께 확장 가능한 재사용 시스템으로 이어집니다.",
  },
  {
    title: "협업을 위한 디자인",
    description:
      "명확한 문서화와 네이밍 규칙으로 원활한 핸드오프를 위해 결과물을 만듭니다.",
  },
  {
    title: "데이터 기반 의사결정",
    description:
      "추측이 아닌 리서치 인사이트와 분석 데이터로 디자인 선택을 검증합니다.",
  },
]

export function AboutSection() {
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
      { threshold: 0.15 }
    )

    el.classList.add("opacity-0", "translate-y-8")
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-24 py-24 transition-all duration-700 ease-out lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <p className="mb-12 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          소개
        </p>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left — introduction */}
          <div>
            <p className="text-lg leading-relaxed text-foreground">
              3년간 UI/UX 디자이너로서 확장 가능한 디자인 시스템과 팀 정렬을 유지하는 운영 구조를 만드는 데 집중해왔습니다. 프로덕트 사고, 콘텐츠 디자인, 체계적 문제 해결의 교차점에서 일합니다.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              UX 워크플로우를 재구성하고, AI 기반 디자인 프로세스를 통합하며, 여러 제품 라인에서 사용되는 컴포넌트 라이브러리를 구축해왔습니다. 사용자와 그들을 위해 제품을 만드는 팀 모두의 마찰을 줄이는 데 깊이 관심을 두고 있습니다.
            </p>
          </div>

          {/* Right — key principles */}
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <div
                key={p.title}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-foreground/20 hover:shadow-sm"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
