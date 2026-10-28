import { siteConfig } from '@/lib/site'
import { GithubIcon, LinkedinIcon } from './brand-icons'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row md:px-8">
        <p>
          {'© '}
          {new Date().getFullYear()} {siteConfig.name}. Built with intent.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex size-9 items-center justify-center rounded-full hover:bg-white/5 hover:text-cyan"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex size-9 items-center justify-center rounded-full hover:bg-white/5 hover:text-cyan"
          >
            <GithubIcon className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
