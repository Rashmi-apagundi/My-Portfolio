'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const ACHIEVEMENTS = [
  {
    type:  'PATENT · PUBLISHED',
    title: 'Patent Published',
    org:   'Government of India',
    desc:  'AI-Powered Afforestation Strategy Planner — patent officially published. Patent Application No: 202541120399. Recognising the novel approach to combining NDVI, climate and soil intelligence for ecological planning.',
    year:  '2024',
  },
  {
    type:  'COMPETITION',
    title: 'NEC 2024 Finalist',
    org:   'E-Cell IIT Bombay',
    desc:  'Selected as a National Entrepreneurship Challenge finalist — one of the most prestigious startup competitions in India, organised by IIT Bombay.',
    year:  '2024',
  },
  {
    type:  'HACKATHON',
    title: 'NeoNexus 36.0',
    org:   'National Hackathon',
    desc:  'Ranked Top 6 nationally in NeoNexus 36.0, a competitive 36-hour hackathon with participants from premier engineering institutions across India.',
    year:  '2024',
  },
  {
    type:  'IDEATHON',
    title: 'BITM Ideathon',
    org:   'BITM, Ballari',
    desc:  'Secured 3rd Place at the institution-level ideathon, presenting the Verdantia concept as a scalable solution to afforestation challenges.',
    year:  '2023',
  },
]

export default function Achievements() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section ref={ref} className="section-wrapper py-24 border-t border-stone">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-16"
      >
        <p className="section-label mb-4">Recognition</p>
        <h2 className="section-heading">Achievements</h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-stone" />

        <div className="space-y-0">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 * i, ease: EASE }}
              className="relative pl-10 pb-14 last:pb-0 group"
            >
              {/* Timeline dot */}
              <div
                className="
                  absolute left-[-4px] top-[3px]
                  w-2.5 h-2.5 rounded-full
                  border border-sage bg-canvas
                  group-hover:bg-sage
                  transition-colors duration-300
                "
              />

              {/* Content */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex-1 max-w-xl">
                  <p className="section-label mb-2">{item.type}</p>
                  <h3 className="font-body text-[17px] font-semibold text-ink leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="font-body text-[13px] text-sage mb-3">{item.org}</p>
                  <p className="font-body text-[14px] text-ink-muted leading-[1.7]">{item.desc}</p>
                </div>

                {/* Year */}
                <span className="font-display text-[36px] sm:text-[44px] font-light text-stone flex-shrink-0 leading-none">
                  {item.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
