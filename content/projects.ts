export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  repoUrl: string
}

export const projects: Project[] = [
  {
    id: 'insureinv',
    title: 'InsureInv',
    description: 'A Minecraft plugin that lets players spend a charge to keep their inventory and XP when they die.',
    tags: ['Kotlin', 'Bukkit', 'Spigot'],
    repoUrl: 'https://github.com/callmebirri/InsureInv',
  },
  {
    id: 'project-3',
    title: 'BirriPortfolio',
    description: 'This portfolio, built with Next.js and TypeScript.',
    tags: ['React', 'Next.js', 'TypeScript'],
    repoUrl: 'https://github.com/callmebirri/BirriPortfolio',
  },
  {
    id: 'project-1',
    title: 'locket-gold-lsposed',
    description: 'An LSPosed module for runtime analysis of the Locket Android app.',
    tags: ['Kotlin', 'LSPosed'],
    repoUrl: 'https://github.com/callmebirri/locket-gold-lsposed',
  },
  {
    id: 'project-2',
    title: 'DFRoot-headless',
    description: 'A headless fork of DFRoot.',
    tags: ['C', 'Java'],
    repoUrl: 'https://github.com/callmebirri/DFRoot-headless',
  },
]
