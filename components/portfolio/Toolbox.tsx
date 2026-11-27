'use client'

import { useState } from 'react'
import { techStack } from '@/content/stack'

const categories = [
  { value: 'all', label: 'All' },
  { value: 'language', label: 'Languages' },
  { value: 'framework', label: 'Frameworks' },
  { value: 'tool', label: 'Tools' },
] as const

export default function Toolbox() {
  const [category, setCategory] = useState<(typeof categories)[number]['value']>('all')
  const technologies = category === 'all'
    ? techStack
    : techStack.filter((technology) => technology.category === category)

  return (
    <div>
      <div className="toolbox-filters" role="group" aria-label="Filter technologies">
        {categories.map(({ value, label }) => (
          <button
            type="button"
            key={value}
            aria-pressed={category === value}
            aria-controls="technologies"
            onClick={() => setCategory(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className="technology-list" id="technologies" aria-label="Technologies">
        {technologies.map(({ label }) => <li className="chip" key={label}>{label}</li>)}
      </ul>
    </div>
  )
}
