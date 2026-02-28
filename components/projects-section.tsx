"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "디자인 시스템 전면 개편",
    problem:
      "3개 제품 라인에 걸쳐 비일관적인 컴포넌트가 개발 주기를 느리게 만들고 있었습니다.",
    role: "리드 UI/UX 디자이너",
    outcome: "디자인-개발 핸드오프 시간 40% 단축",
    image: "/images/project-1.jpg",
  },
  {
    title: "모바일 UX 구조 개선",
    problem:
      "불명확한 내비게이션 패턴으로 인해 온보딩 이탈률이 62%에 달했습니다.",
    role: "UX 디자이너 & 리서처",
    outcome: "8주 만에 이탈률 28%로 감소",
    image: "/images/project-2.jpg",
  },
  {
    title: "SaaS 대시보드 리디자인",
    problem:
      "데이터가 많은 대시보드가 사용자를 압도하여 핵심 인사이트가 너무 많은 클릭 뒤에 숨겨져 있었습니다.",
    role: "프로덕트 디자이너",
    outcome: "작업 완료 시간 35% 단축",
    image: "/images/project-3.jpg",
  },
]

export function ProjectsSection() {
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
      { threshold: 0.1 }
    )

    el.classList.add("opacity-0", "translate-y-8")
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="scroll-mt-24 py-24 transition-all duration-700 ease-out lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <p className="mb-12 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          주요 프로젝트
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-base font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.problem}
                </p>

                <div className="mt-4 flex flex-col gap-1.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      역할
                    </span>
                    <span className="text-sm text-foreground">
                      {project.role}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      성과
                    </span>
                    <span className="text-sm text-foreground">
                      {project.outcome}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <button className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent">
                    케이스 스터디 보기
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
