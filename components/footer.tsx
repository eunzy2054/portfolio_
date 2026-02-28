export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row lg:px-8">
        <p>&copy; {new Date().getFullYear()} 포트폴리오. All rights reserved.</p>
        <div className="flex gap-6">
          <a
            href="mailto:hello@example.com"
            className="transition-colors hover:text-foreground"
          >
            이메일
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            링크드인
          </a>
        </div>
      </div>
    </footer>
  )
}
