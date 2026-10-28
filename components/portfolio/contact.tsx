import { ArrowUpRight, Mail } from 'lucide-react'
import { siteConfig } from '@/lib/site'
import { SectionHeading } from './section-heading'
import { ContactForm } from './contact-form'
import { GithubIcon, LinkedinIcon } from './brand-icons'

const channels = [
  { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', value: 'Connect professionally', href: siteConfig.linkedin, icon: LinkedinIcon, external: true },
  { label: 'GitHub', value: 'Browse my code', href: siteConfig.github, icon: GithubIcon, external: true },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 size-[36rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-indigo/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="contact-heading"
          index="04"
          eyebrow="Contact"
          title="Let's build something intelligent."
          description="Have a project involving AI, automation, or product design? Send a message and I'll respond within a couple of days."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <ul className="flex flex-col gap-4 lg:col-span-2">
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-cyan/30"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display font-semibold">{label}</span>
                    <span className="block truncate text-sm text-muted-foreground">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="glass rounded-3xl p-6 md:p-8 lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
