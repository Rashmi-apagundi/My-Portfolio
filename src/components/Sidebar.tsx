'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavChild {
  label: string
  href: string
  id?: string
  external?: boolean
}

interface NavGroup {
  label: string
  href?: string
  id?: string
  children?: NavChild[]
}

// ─── Navigation data ─────────────────────────────────────────────────────────

const NAV: NavGroup[] = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  {
    label: 'CRAFT',
    children: [
      { label: 'Verdantia', href: '#verdantia', id: 'verdantia' },
      { label: 'AI Mock Interview', href: '#ai-mock-interview', id: 'ai-mock-interview' },
      { label: 'Peerverse', href: '#peerverse', id: 'peerverse' },
    ],
  },
  {
    label: 'WRITING',
    children: [
      { label: 'Blogs', href: '#blog', id: 'blog' },
    ],
  },
  {
    label: 'CONNECT',
    children: [
      { label: 'GitHub', href: 'https://github.com/Rashmi-apagundi', external: true },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rashmi-apagundi?utm_source=share_via&utm_content=profile&utm_medium=member_android', external: true },
      { label: 'Email', href: 'mailto:apagundirashmi@gmail.com', external: true },
    ],
  },
]

const ALL_IDS = ['about', 'verdantia', 'ai-mock-interview', 'peerverse', 'blog', 'skills', 'achievements', 'connect']

// ─── Component ───────────────────────────────────────────────────────────────

export default function Sidebar() {
  const [activeId, setActiveId] = useState<string>('about')
  const [mobileOpen, setMobileOpen] = useState(false)

  // Active section via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    ALL_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id)
        },
        { threshold: 0.15, rootMargin: '-10% 0px -65% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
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

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Mobile top bar ──────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-canvas/95 backdrop-blur-sm border-b border-stone flex items-center justify-between px-6">
        <span className="font-body text-[14px] font-semibold text-ink tracking-tight">A Rashmi</span>
        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="relative w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''
              }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''
              }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''
              }`}
          />
        </button>
      </header>

      {/* ── Backdrop ────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/10 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar panel ───────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-[280px] z-50
          bg-canvas border-r border-stone
          flex flex-col overflow-y-auto
          transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* ── Profile ─────────────────────────────────────── */}
        <div className="px-8 pt-10 pb-8 border-b border-stone flex-shrink-0">
          <div className="mb-5 flex justify-start">
            <Image
              src="/profile.jpg"
              alt="A Rashmi"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover shadow-sm border border-stone"
            />
          </div>

          <p className="font-body text-[14px] font-semibold text-ink tracking-tight leading-tight">A Rashmi</p>
          <p className="font-body text-[12px] text-ink-muted mt-0.5 leading-snug">AI Systems Builder</p>
        </div>

        {/* ── Navigation ──────────────────────────────────── */}
        <nav className="flex-1 px-8 py-8 space-y-8">
          {NAV.map((group) =>
            group.href ? (
              // ── Direct link (ABOUT) ──
              <button
                key={group.label}
                onClick={() => scrollTo(group.href!)}
                className={`block text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 font-body ${activeId === group.id
                    ? 'text-ink'
                    : 'text-sage hover:text-ink-muted'
                  }`}
              >
                {group.label}
              </button>
            ) : (
              // ── Group with children ──
              <div key={group.label}>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-sage font-body mb-3">
                  {group.label}
                </p>
                <ul className="space-y-[6px] border-l border-stone pl-4">
                  {group.children?.map((child) =>
                    child.external ? (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[13px] text-ink-muted hover:text-ink transition-colors duration-150 font-body py-0.5"
                        >
                          {child.label}
                          <svg
                            className="w-2.5 h-2.5 opacity-40"
                            viewBox="0 0 10 10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path d="M1 9L9 1M9 1H3M9 1V7" />
                          </svg>
                        </a>
                      </li>
                    ) : (
                      <li key={child.label}>
                        <button
                          onClick={() => scrollTo(child.href)}
                          className={`block w-full text-left text-[13px] font-body py-0.5 transition-colors duration-150 ${activeId === child.id
                              ? 'text-ink font-medium'
                              : 'text-ink-muted hover:text-ink'
                            }`}
                        >
                          {child.label}
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>
            )
          )}
        </nav>

        {/* ── Footer ──────────────────────────────────────── */}
        <div className="px-8 py-5 border-t border-stone flex-shrink-0">
          <p className="text-[11px] font-body text-stone-dark">© 2024 A Rashmi</p>
        </div>
      </aside>
    </>
  )
}
