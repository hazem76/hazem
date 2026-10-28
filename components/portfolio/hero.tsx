'use client'

import dynamic from 'next/dynamic'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { useTypewriter } from '@/hooks/use-typewriter'

const HeroCanvas = dynamic(() => import('./hero-canvas'), { ssr: false })

const roles = ['SaaS Software Engineer', 'AI Engineer', 'Automation Specialist', 'UI/UX Designer']

export function Hero() {
  const text = useTypewriter(roles)

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 size-[28rem] rounded-full bg-indigo/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 size-[24rem] rounded-full bg-cyan/10 blur-3xl" />

      <div className="absolute inset-0 opacity-35 md:opacity-60 lg:opacity-100">
        <HeroCanvas />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="pointer-events-auto max-w-2xl">
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            Available for AI & automation projects
          </p>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {"Hi, I'm "}
            <span className="text-gradient">Hazem Gamal</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-medium text-foreground/90 sm:text-3xl" aria-live="polite">
            <span className="sr-only">SaaS Software Engineer, AI Engineer, Automation Specialist, and UI/UX Designer</span>
            <span aria-hidden="true">
              <span className="font-mono text-cyan">{'> '}</span>
              {text}
              <span className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-1 bg-cyan" />
            </span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Bridging the gap between complex infrastructure, intelligent AI deployments, and seamless
            digital execution.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="glow-cyan bg-gradient-brand group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Explore Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-medium text-foreground backdrop-blur transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              {"Let's Connect"}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-cyan md:flex"
      >
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-cyan to-transparent" />
      </a>
    </section>
  )
}
