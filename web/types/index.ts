// Sanity document types

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface SocialLink {
  platform: string
  url: string
}

export interface MainInfo {
  _id: string
  name: string
  title?: string
  bio?: string
  email?: string
  phone?: string
  location?: string
  socialLinks?: SocialLink[]
  profileImageUrl?: string
  resumeUrl?: string
}

export interface AboutPage {
  _id: string
  title: string
  subtitle?: string
  content?: unknown[]
  featuredImageUrl?: string
  seo?: SEO
}

export interface ContactPage {
  _id: string
  title: string
  subtitle?: string
  description?: string
  email?: string
  phone?: string
  address?: string
  mapLocation?: {
    lat: number
    lng: number
  }
  formSettings?: {
    showForm?: boolean
    formTitle?: string
    submitButtonText?: string
    successMessage?: string
  }
  seo?: SEO
}

export type LocationType = 'onsite' | 'remote' | 'hybrid'

export type EmploymentType =
  | 'fulltime'
  | 'parttime'
  | 'contract'
  | 'freelance'
  | 'internship'
  | 'projectbased'

/** One continuous period (or role) at a company. */
export interface ExperienceStint {
  _key: string
  title: string
  employmentType?: EmploymentType
  location?: string
  locationType?: LocationType
  startDate: string
  endDate?: string
  isCurrent?: boolean
  description?: unknown[]
  technologies?: string[]
}

/** One company. A company you left and rejoined has several stints, listed once. */
export interface Experience {
  _id: string
  company: string
  companyUrl?: string
  companyLogoUrl?: string
  order?: number
  /** Newest-first — guaranteed by experiencesQuery. */
  stints: ExperienceStint[]
}

export interface Education {
  _id: string
  degree: string
  fieldOfStudy: string
  institution: string
  institutionUrl?: string
  institutionLogoUrl?: string
  location?: string
  startDate?: string
  endDate?: string
  isCurrent?: boolean
  grade?: string
  description?: unknown[]
  achievements?: string[]
  order?: number
}

export interface Skill {
  _id: string
  name: string
  category?: string
  iconUrl?: string
  proficiency?: number
  yearsOfExperience?: number
  description?: string
  isFeatured?: boolean
  order?: number
}

export interface Knowledge {
  _id: string
  title: string
  category?: string
  iconUrl?: string
  description?: string
  order?: number
}

export interface Language {
  _id: string
  name: string
  nativeName?: string
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic'
  proficiencyPercentage?: number
  flagUrl?: string
  order?: number
}

export interface Portfolio {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  description?: unknown[]
  imageUrl?: string
  gallery?: {
    url: string
    alt?: string
  }[]
  category?: string
  technologies?: string[]
  liveUrl?: string
  sourceUrl?: string
  client?: string
  completionDate?: string
  isFeatured?: boolean
  order?: number
  seo?: SEO
}

export interface Post {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  content?: unknown[]
  imageUrl?: string
  categories?: string[]
  tags?: string[]
  publishedAt?: string
  isPublished?: boolean
  isFeatured?: boolean
  readingTime?: number
  seo?: SEO
}

export interface Recommendation {
  _id: string
  authorName: string
  authorTitle?: string
  authorCompany?: string
  authorImageUrl?: string
  authorLinkedIn?: string
  relationship?: string
  content: string
  date?: string
  isFeatured?: boolean
  order?: number
}

export interface CodingProfile {
  _id: string
  platform: string
  customPlatformName?: string
  username?: string
  profileUrl: string
  iconUrl?: string
  stats?: {
    label: string
    value: string
  }[]
  description?: string
  isFeatured?: boolean
  order?: number
}

export interface SEO {
  metaTitle?: string
  metaDescription?: string
  ogImage?: SanityImage
}
