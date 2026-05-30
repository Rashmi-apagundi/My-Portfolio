'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  return (
    <section className="
      min-h-screen flex flex-col justify-center
      section-wrapper
      pt-28 lg:pt-0
      pb-16
    ">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1">
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-body text-[14px] text-ink-muted tracking-wide mb-10"
          >
            Hello there 👋
          </motion.p>

          {/* Main statement */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="
              font-display font-light text-ink tracking-tight leading-[1.08]
              text-[36px] sm:text-[42px] md:text-[48px] xl:text-[54px]
              max-w-4xl
            "
          >
            I&apos;m Rashmi — exploring the space where artificial intelligence meets design, engineering, and human imagination.<br/><br/>
            <span className="text-[26px] sm:text-[30px] md:text-[34px]">Building today. Learning endlessly. Creating what&apos;s next.</span>
          </motion.h1>

          {/* Role line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex items-center gap-5"
          >
            <div className="w-7 h-px bg-stone-dark" />
            <p className="font-body text-[12px] tracking-[0.14em] uppercase text-ink-muted">
              AI Systems Builder&nbsp;&nbsp;·&nbsp;&nbsp;Generative AI Developer
            </p>
          </motion.div>

          {/* Availability badge & Resume */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <span className="inline-flex items-center gap-2.5 font-body text-[12px] text-ink-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sage" />
              </span>
              Open to collaboration &amp; opportunities
            </span>

            <a
              href="https://drive.google.com/file/d/1hDNKZBY9CwpyAcJ11Q7yoovHuIushE1D/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-2.5 rounded-full font-body text-[13px] font-medium hover:bg-sage transition-colors"
            >
              View Resume
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 14L14 2M14 2H6M14 2V10" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="flex-shrink-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] rounded-[2rem] overflow-hidden border-2 border-stone shadow-xl"
        >
          <Image src="/profile.jpg" alt="A Rashmi" width={400} height={400} className="w-full h-full object-cover" />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="absolute bottom-10 left-8 sm:left-12 lg:left-16 xl:left-20 hidden sm:flex items-center gap-2"
      >
        <div className="w-px h-12 bg-stone" />
        <p className="font-body text-[11px] tracking-[0.14em] uppercase text-stone-dark rotate-0">Scroll</p>
      </motion.div>
    </section>
  )
}
