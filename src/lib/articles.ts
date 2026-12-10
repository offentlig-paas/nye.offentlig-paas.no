// Import all articles statically to ensure they're bundled in production
import { article as aiKodeagenterUndersokelse2026 } from '@/app/artikkel/ai-kodeagenter-undersokelse-2026/article'
import { article as kiKodeagenterUndersokelse2027 } from '@/app/artikkel/ki-kodeagenter-undersokelse-2027/article'
import { article as arsberetning2024 } from '@/app/artikkel/arsberetning-2024/article'
import { article as fagdagDataplattform } from '@/app/artikkel/fagdag-dataplattform-mai-2024/article'
import { article as kiErfaringsdeling2026 } from '@/app/artikkel/ki-kodeagenter-erfaringsdeling-mai-2026/article'
import { article as plattformmodenhet2024 } from '@/app/artikkel/plattformmodenhet-2024/article'
import { article as plattformundersokelse2027 } from '@/app/artikkel/plattformundersokelse-2027/article'
import { article as plattformmodenhetUndersokelse2025 } from '@/app/artikkel/plattformmodenhet-undersokelse-2025/article'
import { article as stateOfPlatforms2024 } from '@/app/artikkel/state-of-platforms-2024/article'
import { article as stateOfPlatforms2026 } from '@/app/artikkel/state-of-platforms-2026/article'

interface Article {
  title: string
  description: string
  author: string
  date: string
  tags?: string[]
}

export interface ArticleWithSlug extends Article {
  slug: string
}

const allArticles: ArticleWithSlug[] = [
  {
    ...aiKodeagenterUndersokelse2026,
    slug: 'ai-kodeagenter-undersokelse-2026',
  },
  {
    ...kiKodeagenterUndersokelse2027,
    slug: 'ki-kodeagenter-undersokelse-2027',
  },
  {
    ...plattformundersokelse2027,
    slug: 'plattformundersokelse-2027',
  },
  { ...arsberetning2024, slug: 'arsberetning-2024' },
  { ...fagdagDataplattform, slug: 'fagdag-dataplattform-mai-2024' },
  {
    ...kiErfaringsdeling2026,
    slug: 'ki-kodeagenter-erfaringsdeling-mai-2026',
  },
  { ...plattformmodenhet2024, slug: 'plattformmodenhet-2024' },
  {
    ...plattformmodenhetUndersokelse2025,
    slug: 'plattformmodenhet-undersokelse-2025',
  },
  { ...stateOfPlatforms2024, slug: 'state-of-platforms-2024' },
  { ...stateOfPlatforms2026, slug: 'state-of-platforms-2026' },
]

export async function getAllArticles() {
  return allArticles.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}

export async function getArticlesByTag(tag: string) {
  const articles = await getAllArticles()
  return articles.filter(a => a.tags?.includes(tag))
}
