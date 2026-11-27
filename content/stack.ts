export interface TechChip {
  label: string
  category: 'language' | 'framework' | 'tool'
}

export const techStack: TechChip[] = [
  { label: 'Java', category: 'language' },
  { label: 'Kotlin', category: 'language' },
  { label: 'C++', category: 'language' },
  { label: 'TypeScript', category: 'language' },
  { label: 'JavaScript', category: 'language' },
  { label: 'SQL', category: 'language' },
  { label: 'Python', category: 'language' },
  { label: 'React', category: 'framework' },
  { label: 'Spring Boot', category: 'framework' },
  { label: 'Flutter', category: 'framework' },
  { label: 'Git', category: 'tool' },
  { label: 'JetBrains', category: 'tool' },
  { label: 'Docker', category: 'tool' },
  { label: 'Kubernetes', category: 'tool' },
]

export const passions = [
  'Competitive programming',
  'Minecraft modding',
  'Web development',
  'System design',
  'Open source',
]

export const quickFacts = [
  { label: 'Education', value: 'Informatics · K15 · Bao Loc HSFTG' },
  { label: 'Location', value: 'Lam Dong, Vietnam' },
]
