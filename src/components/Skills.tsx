'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const SKILL_GROUPS = [
  {
    label:  'Languages',
    skills: ['Python', 'C++', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    label:  'Frameworks & Tech',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'React.js', 'Gradio', 'LangChain'],
  },
  {
    label:  'AI/GenAI',
    skills: ['Prompt Engineering', 'RAG Pipelines', 'AssemblyAI'],
  },
  {
    label:  'Database & Cloud',
    skills: ['SQL', 'NO SQL', 'AWS (EC2, S3, DynamoDB)'],
  },
  {
    label:  'Coursework',
    skills: ['OOPs', 'Operating Systems', 'Computer Networks', 'Database Management Systems', 'Generative AI'],
  },
  {
    label:  'Tools & Platforms',
    skills: ['Visual Studio Code', 'Git', 'GitHub', 'Google Colab', 'Hugging Face', 'n8n'],
  },
]

export default function Skills() {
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
        <p className="section-label mb-4">Expertise</p>
        <h2 className="section-heading">Technical skills</h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12">
        {SKILL_GROUPS.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.06 * i, ease: EASE }}
          >
            <p className="section-label mb-4">{group.label}</p>
            <ul className="space-y-2.5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="font-body text-[14px] text-ink-muted hover:text-ink transition-colors duration-150 cursor-default"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
