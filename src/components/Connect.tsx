'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const LINKS = [
  {
    label: 'GitHub',
    url:   'https://github.com/Rashmi-apagundi',
    desc:  'See the code',
    arrow: true,
  },
  {
    label: 'LinkedIn',
    url:   'https://www.linkedin.com/in/rashmi-apagundi?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    desc:  'Connect professionally',
    arrow: true,
  },
  {
    label: 'Email',
    url:   'mailto:apagundirashmi@gmail.com',
    desc:  'apagundirashmi@gmail.com',
    arrow: false,
  },
  {
    label: 'Phone',
    url:   'tel:+918217432451',
    desc:  '+91 82174 32451',
    arrow: false,
  },
]

export default function Connect() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section ref={ref} className="section-wrapper py-32 border-t-2 border-stone bg-cream/30">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-24 max-w-3xl mx-auto text-center"
      >
        <p className="section-label mb-8">Contact Me</p>
        <h2
          className="
            font-display font-semibold text-ink tracking-tight leading-[1.05]
            text-[54px] sm:text-[68px] md:text-[76px]
            mb-8
          "
        >
          Let&apos;s build something meaningful.
        </h2>
        <p className="font-body text-[20px] sm:text-[22px] font-medium text-ink-muted leading-[1.8]">
          Always open to discussing AI projects, research collaborations, or
          just a conversation about technology and ideas.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4 lg:gap-8 max-w-4xl mx-auto mb-32">
        {LINKS.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.12 + i * 0.08, ease: EASE }}
            className="
              bg-canvas px-8 py-10
              border-2 border-stone rounded-2xl
              flex flex-col justify-center items-center text-center
              group hover:bg-sage-faint hover:border-sage/40 hover:shadow-xl hover:-translate-y-1
              transition-all duration-300
              min-h-[180px]
            "
          >
            <div className="flex flex-col items-center justify-center mb-3">
              <p className="font-body text-[24px] font-bold text-ink mb-1 group-hover:text-sage transition-colors">{link.label}</p>
              {link.arrow && (
                <svg
                  className="w-6 h-6 text-stone-dark group-hover:text-sage transition-colors mt-2"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2 14L14 2M14 2H6M14 2V10" />
                </svg>
              )}
            </div>
            <p className="font-body text-[18px] font-medium text-ink-muted group-hover:text-ink transition-colors">
              {link.desc}
            </p>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 border-t-2 border-stone"
      >
        <p className="font-body text-[15px] font-medium text-stone-dark">
          © 2024 A Rashmi. Built with Next.js &amp; Framer Motion.
        </p>
        <p className="font-body text-[15px] font-medium text-stone-dark">
          Ballari, Karnataka, India
        </p>
      </motion.div>
    </section>
  )
}
