'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const NAV = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'EDUCATION', href: '#education', id: 'education' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'ACHIEVEMENTS', href: '#achievements', id: 'achievements' },
  { label: 'CONTACT ME', href: '#contact', id: 'contact' },
]

const ALL_IDS = ['home', 'education', 'skills', 'projects', 'achievements', 'contact']

export default function Navbar() {
  const [activeId, setActiveId]     = useState<string>('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    ALL_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id) },
        { threshold: 0.15, rootMargin: '-10% 0px -65% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  const scrollTo = useCallback((href: string) => {
    if (href.startsWith('#')) {
      const el = document.getElementById(href.slice(1))
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setMobileOpen(false)
  }, [])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-canvas/95 backdrop-blur-md border-b border-stone flex items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => scrollTo('#home')}>
          <Image src="/profile.jpg" alt="A Rashmi" width={40} height={40} className="w-10 h-10 rounded-full object-cover shadow-sm border border-stone" />
          <div>
            <p className="font-body text-[17px] font-semibold text-ink tracking-tight leading-tight">A Rashmi</p>
            <p className="font-body text-[14px] text-ink-muted leading-snug hidden sm:block">AI Systems Builder</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              className={`text-[13px] xl:text-[14px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 font-body ${
                activeId === item.id ? 'text-ink' : 'text-sage hover:text-ink-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://drive.google.com/file/d/1hDNKZBY9CwpyAcJ11Q7yoovHuIushE1D/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 bg-ink text-canvas px-6 py-2.5 rounded-full font-body text-[14px] font-medium hover:bg-sage transition-colors"
          >
            Resume
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
        >
          <span className={`block w-6 h-[2px] bg-ink transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-[2px] bg-ink transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-ink transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-0 right-0 bg-canvas border-b border-stone z-40 p-6 shadow-xl lg:hidden flex flex-col gap-6"
          >
            {NAV.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="text-left text-[16px] font-semibold tracking-[0.1em] uppercase text-ink font-body"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://drive.google.com/file/d/1hDNKZBY9CwpyAcJ11Q7yoovHuIushE1D/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-center bg-ink text-canvas px-6 py-3 rounded-full font-body text-[15px] font-medium hover:bg-sage transition-colors"
            >
              View Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
