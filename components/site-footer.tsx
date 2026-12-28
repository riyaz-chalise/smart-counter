import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <Logo showTagline />
        <p className="text-sm text-muted-foreground">
          Made in Nepal for the counters of South Asia · © {new Date().getFullYear()} Smart Counter
        </p>
        <a
          href="mailto:founderriyaz@gmail.com"
          className="font-mono text-sm text-muted-foreground hover:text-foreground"
        >
          founderriyaz@gmail.com
        </a>
      </div>
    </footer>
  )
}
