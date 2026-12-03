"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <LazyMotion features={domAnimation}>
      <section className="relative flex min-h-205 flex-col justify-end overflow-hidden px-4 pb-12 sm:px-8 sm:pb-20 md:min-h-screen md:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_72%_42%,rgba(127,255,178,0.12)_0%,transparent_65%),radial-gradient(ellipse_45%_45%_at_18%_75%,rgba(127,180,255,0.07)_0%,transparent_65%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(30,30,48,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(30,30,48,0.4)_1px,transparent_1px)] bg-size-[64px_64px]" />
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 80, scale: 0.96 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: shouldReduceMotion ? 0 : 0.2, type: 'spring', stiffness: 70 }}
          className="relative z-10 max-w-225"
        >
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-6 font-mono text-xs uppercase tracking-widest text-[#7fffb2]"
          >
            Available for work · 2026
          </m.div>

          <m.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.35, type: 'spring', stiffness: 70 }}
            className="m-0 mb-6 font-serif text-[clamp(52px,8vw,108px)] font-light leading-none tracking-[-0.02em] text-[#e8e8f0]"
          >
            Sujit Shahi
            <br />
            <em className="font-light italic text-[#7fffb2]">Frontend</em>{' '}
            Developer
          </m.h1>

          <m.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.5, type: 'spring', stiffness: 70 }}
            className="mb-12 max-w-130 text-[17px] leading-[1.7] text-[#9ca3af]"
          >
            I spend my time building frontend interfaces and continuously learning more about full-stack development.
          </m.p>

          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.65, type: 'spring', stiffness: 70 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-[#D1D5DB] px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#07070e] no-underline transition hover:brightness-110"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center border border-[#3a3a58] px-7 py-3 text-[13px] uppercase tracking-[0.04em] text-[#b4b4c8] no-underline transition hover:border-[#7fffb2]/60 hover:text-[#e8e8f0]"
            >
              Get in Touch
            </a>
          </m.div>
        </m.div>

        <div className="absolute bottom-20 right-12 hidden flex-col items-center gap-2 md:flex">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4a4a68] [writing-mode:vertical-rl]">
            Scroll
          </div>
          <div className="h-12 w-px bg-linear-to-b from-[#4a4a68] to-transparent" />
        </div>
      </section>
    </LazyMotion>
  )
}