'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const EASE = [0.22, 1, 0.36, 1] as const

interface Project {
  id:          string
  number:      string
  category:    string
  title:       string
  subtitle:    string
  description: string
  features:    string[]
  stack:       string[]
  link?:       string
  visual?:     'verdantia' | 'interview'
}

const PROJECTS: Project[] = [
  {
    id:          'verdantia',
    number:      'COMPLETED',
    category:    'AI SYSTEM',
    title:       'Verdantia',
    subtitle:    'AI-Based Afforestation Planner',
    description: 'An AI-driven afforestation platform that uses NDVI, climate and soil intelligence to recommend optimal plantation strategies.',
    features:    ['GPS mapping', 'Species recommendation', 'Analytics dashboard', 'Community verification'],
    stack:       ['React', 'Flask', 'MongoDB', 'AI Models'],
    link:        'https://verdantia13.vercel.app/login',
    visual:      'verdantia',
  },
  {
    id:          'ai-mock-interview',
    number:      'COMPLETED',
    category:    'AI PLATFORM',
    title:       'AI Mock Interview',
    subtitle:    'Intelligent Interview Simulation Platform',
    description: 'A realistic interview simulation platform that pairs conversational AI with voice interaction and detailed performance analysis.',
    features:    ['Gemini AI generation', 'Live transcription', 'Voice synthesis', 'Automated scoring'],
    stack:       ['Next.js', 'Gemini API', 'AssemblyAI', 'Murf AI'],
    link:        'https://16.170.236.240.nip.io/',
    visual:      'interview',
  },
  {
    id:          'freight-intelligence',
    number:      'ONGOING',
    category:    'AI & OPTIMIZATION',
    title:       'Autonomous Freight Intelligence',
    subtitle:    'Intelligent railway freight optimization platform',
    description: 'An intelligent railway freight optimization platform that improves operations through smart wagon allocation, route optimization, and real-time monitoring.',
    features:    ['Smart wagon allocation', 'Graph-based route optimization', 'Freight tracking', 'Demand analysis'],
    stack:       ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'OpenRouteService'],
  },
  {
    id:          'lyricmind',
    number:      'ONGOING',
    category:    'GEN AI PLATFORM',
    title:       'LyricMind AI',
    subtitle:    'AI-Powered Emotional Intelligence Platform',
    description: 'Built a full-stack GenAI platform that analyzes music preferences, micro-thoughts, and voice reflections to generate personalized emotional insights and growth recommendations.',
    features:    ['Emotional analysis', 'RAG-based memory system', 'AI-generated emotional timelines', 'Weekly growth reports'],
    stack:       ['React.js', 'Node.js', 'MongoDB', 'LangChain', 'RAG Pipelines', 'Hugging Face', 'AssemblyAI', 'Spotify API'],
  },
  {
    id:          'peerverse',
    number:      'ONGOING',
    category:    'PLATFORM',
    title:       'Peerverse',
    subtitle:    'Peer Networking Platform',
    description: 'A peer networking platform designed for meaningful collaboration, community building and intelligent connections — turning fragmented student networks into a unified, productive ecosystem.',
    features:    ['Community rooms', 'Smart peer matching', 'Project discovery board', 'Collaborative workspaces'],
    stack:       ['React', 'Node.js', 'MongoDB', 'Socket.io'],
  },
]

function VerdantiaVisual() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-stone/20">
      <Image src="/verdantia.png" alt="Verdantia Dashboard" fill className="object-contain" />
    </div>
  )
}

function InterviewVisual() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-stone/20">
      <Image src="/ai-mock.png" alt="AI Mock Interview" fill className="object-contain" />
    </div>
  )
}

const VISUALS = {
  verdantia: VerdantiaVisual,
  interview: InterviewVisual,
}

function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const Visual = project.visual ? VISUALS[project.visual] : null

  return (
    <motion.div
      ref={ref}
      id={project.id}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: EASE }}
      className="border-2 border-stone rounded-3xl p-8 flex flex-col bg-canvas hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full"
    >
      <div className="flex items-center gap-4 mb-8">
        {project.number === 'ONGOING' ? (
           <span className="font-body text-[13px] font-bold tracking-[0.2em] text-sage bg-sage-faint border border-sage/30 px-4 py-2 rounded-full uppercase shadow-sm">ONGOING</span>
        ) : (
           <span className="font-body text-[13px] font-bold tracking-[0.2em] text-ink bg-stone border border-stone-dark/30 px-4 py-2 rounded-full uppercase shadow-sm">COMPLETED</span>
        )}
      </div>

      {Visual && (
        <div className="rounded-2xl overflow-hidden mb-10 aspect-video relative bg-stone/10 border-2 border-stone/50 shadow-sm">
          <Visual />
        </div>
      )}

      <h3 className="font-display text-[34px] sm:text-[40px] font-bold text-ink leading-[1.1] mb-3">
        {project.title}
      </h3>
      <p className="font-body text-[17px] font-semibold text-sage tracking-wide mb-5">
        {project.subtitle}
      </p>

      <p className="font-body text-[18px] leading-[1.7] font-medium text-ink-muted mb-10 flex-grow">
        {project.description}
      </p>

      <div className="mb-10">
        <p className="font-body text-[15px] font-bold tracking-[0.15em] uppercase text-ink mb-5 border-b border-stone pb-2">
          Key Features
        </p>
        <ul className="space-y-3">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-4 font-body text-[16px] font-medium text-ink-muted">
              <span className="w-2 h-2 rounded-full bg-sage flex-shrink-0" />
              {f}
            </li>
          ))}
          {project.features.length > 3 && (
             <li className="flex items-center gap-4 font-body text-[15px] font-medium italic text-ink-muted/70">
               + {project.features.length - 3} more features
             </li>
          )}
        </ul>
      </div>

      <div className="mb-8">
        <p className="font-body text-[15px] font-bold tracking-[0.15em] uppercase text-ink mb-5 border-b border-stone pb-2">
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-3">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="font-body text-[15px] font-semibold text-ink-muted bg-cream border border-stone px-4 py-2 rounded-lg"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && <span className="font-body text-[15px] font-semibold text-ink-muted px-2 py-2">+{project.stack.length - 6}</span>}
        </div>
      </div>

      {project.link && (
        <a
          href={project.link}
          className="inline-flex items-center justify-center w-full gap-3 font-body text-[18px] font-bold text-canvas bg-ink hover:bg-sage px-6 py-4 rounded-xl transition-colors group mt-auto shadow-md"
        >
          View Live Project
          <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">→</span>
        </a>
      )}
    </motion.div>
  )
}

export default function Projects() {
  const headerRef    = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-5%' })

  return (
    <section className="section-wrapper border-t border-stone py-24 bg-sage-faint/20">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="pb-16"
      >
        <p className="section-label mb-6">Projects</p>
        <h2 className="section-heading !bg-transparent !px-0">Selected work</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-12 lg:gap-16">
        {PROJECTS.map((project, i) => (
          <ProjectBlock key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
