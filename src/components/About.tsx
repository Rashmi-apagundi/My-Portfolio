'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const STATS = [
  { label: 'CGPA', value: '8.2 / 10' },
]

export default function About() {
  const ref      = useRef<HTMLElement>(null)
  const inView   = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section ref={ref} className="section-wrapper py-24 border-t border-stone">
      <motion.p
        className="section-label mb-12"
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: EASE }}
      >
        Education
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
        >
          <p className="font-body text-[18px] sm:text-[20px] font-medium leading-[1.7] text-ink mb-6">
            Computer Science & Engineering<br/>
            <span className="font-normal text-ink-muted text-[16px] sm:text-[18px]">B.E. Undergraduate | 2023 — 2027</span><br/>
            Ballari Institute of Technology & Management
          </p>
          <p className="font-body text-[17px] sm:text-[19px] leading-[1.8] text-ink-muted mb-12">
            Exploring the intersection of software engineering, artificial intelligence, and scalable product development. Focused on building impactful AI-driven solutions through continuous learning and hands-on engineering.
          </p>
        </motion.div>

        <div className="space-y-0">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: EASE }}
              className="border-b border-stone py-8 first:pt-0 last:border-none"
            >
              <p className="section-label mb-3">{stat.label}</p>
              <p className="font-display text-[44px] sm:text-[52px] font-light text-ink leading-none tracking-tight">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
