import { client } from './client'
import {
  mainInfoQuery,
  aboutPageQuery,
  contactPageQuery,
  experiencesQuery,
  educationsQuery,
  skillsQuery,
  knowledgesQuery,
  languagesQuery,
  allPortfoliosQuery,
  featuredPortfoliosQuery,
  portfolioBySlugQuery,
  allPortfolioSlugsQuery,
  allPostsQuery,
  featuredPostsQuery,
  postBySlugQuery,
  allPostSlugsQuery,
  recommendationsQuery,
  featuredRecommendationsQuery,
  codingProfilesQuery,
} from './queries'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityResult = any

// Generic fetch function for Sanity queries
export async function sanityFetch<T = SanityResult>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T> {
  return client.fetch<T>(query, params)
}

// Main Info
export async function getMainInfo(): Promise<SanityResult> {
  return sanityFetch(mainInfoQuery)
}

// About Page
export async function getAboutPage(): Promise<SanityResult> {
  return sanityFetch(aboutPageQuery)
}

// Contact Page
export async function getContactPage(): Promise<SanityResult> {
  return sanityFetch(contactPageQuery)
}

// Experiences
export async function getExperiences(): Promise<SanityResult[]> {
  return sanityFetch(experiencesQuery)
}

// Educations
export async function getEducations(): Promise<SanityResult[]> {
  return sanityFetch(educationsQuery)
}

// Skills
export async function getSkills(): Promise<SanityResult[]> {
  return sanityFetch(skillsQuery)
}

// Knowledges
export async function getKnowledges(): Promise<SanityResult[]> {
  return sanityFetch(knowledgesQuery)
}

// Languages
export async function getLanguages(): Promise<SanityResult[]> {
  return sanityFetch(languagesQuery)
}

// Portfolios
export async function getAllPortfolios(): Promise<SanityResult[]> {
  return sanityFetch(allPortfoliosQuery)
}

export async function getFeaturedPortfolios(): Promise<SanityResult[]> {
  return sanityFetch(featuredPortfoliosQuery)
}

export async function getPortfolioBySlug(slug: string): Promise<SanityResult> {
  return sanityFetch(portfolioBySlugQuery, { slug })
}

export async function getAllPortfolioSlugs(): Promise<string[]> {
  const portfolios = await sanityFetch<{ slug: string }[]>(allPortfolioSlugsQuery)
  return portfolios?.map((p) => p.slug) || []
}

// Posts
export async function getAllPosts(): Promise<SanityResult[]> {
  return sanityFetch(allPostsQuery)
}

export async function getFeaturedPosts(): Promise<SanityResult[]> {
  return sanityFetch(featuredPostsQuery)
}

export async function getPostBySlug(slug: string): Promise<SanityResult> {
  return sanityFetch(postBySlugQuery, { slug })
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await sanityFetch<{ slug: string }[]>(allPostSlugsQuery)
  return posts?.map((p) => p.slug) || []
}

// Recommendations
export async function getRecommendations(): Promise<SanityResult[]> {
  return sanityFetch(recommendationsQuery)
}

export async function getFeaturedRecommendations(): Promise<SanityResult[]> {
  return sanityFetch(featuredRecommendationsQuery)
}

// Coding Profiles
export async function getCodingProfiles(): Promise<SanityResult[]> {
  return sanityFetch(codingProfilesQuery)
}
