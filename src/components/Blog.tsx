'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const COMING_SOON_POSTS = [
  'Building a RAG pipeline from scratch — architecture decisions and trade-offs.',
  'Why prompt engineering is more engineering than art.',
  'Lessons from shipping Verdantia: AI meets ecological science.',
]

export default function Blog() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section ref={ref} className="section-wrapper py-24 border-t border-stone">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-14"
      >
        <p className="section-label mb-4">Writing</p>
        <h2 className="section-heading">Thoughts &amp; insights</h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="font-body text-[16px] leading-[1.8] text-ink-muted max-w-xl"
        >
          I write about AI systems, generative engineering and building at the
          intersection of technology and real-world impact. Expect honest breakdowns,
          not surface-level tutorials.
        </motion.p>

        <div className="space-y-6">
          {COMING_SOON_POSTS.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: EASE }}
              className="border-b border-stone pb-6 last:border-none"
            >
              <p className="font-body text-[14px] text-ink-muted leading-relaxed">{post}</p>
              <span className="inline-flex items-center gap-1.5 font-body text-[11px] tracking-[0.12em] uppercase text-stone-dark mt-3">
                <span className="w-1 h-1 rounded-full bg-stone-dark" />
                Coming soon
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
