// GROQ queries for fetching data from Sanity

// Main Info
export const mainInfoQuery = `*[_type == "mainInfo"][0]{
  _id,
  name,
  title,
  bio,
  email,
  phone,
  location,
  socialLinks,
  "profileImageUrl": profileImage.asset->url,
  "resumeUrl": resumeFile.asset->url
}`

// About Page
export const aboutPageQuery = `*[_type == "aboutPage"][0]{
  _id,
  title,
  subtitle,
  content,
  "featuredImageUrl": featuredImage.asset->url,
  seo
}`

// Contact Page
export const contactPageQuery = `*[_type == "contactPage"][0]{
  _id,
  title,
  subtitle,
  description,
  email,
  phone,
  address,
  mapLocation,
  formSettings,
  seo
}`

// Experiences
export const experiencesQuery = `*[_type == "experience"] | order(order asc, startDate desc){
  _id,
  title,
  company,
  companyUrl,
  "companyLogoUrl": companyLogo.asset->url,
  location,
  locationType,
  employmentType,
  startDate,
  endDate,
  isCurrent,
  description,
  technologies,
  order
}`

// Educations
export const educationsQuery = `*[_type == "education"] | order(order asc, endDate desc){
  _id,
  degree,
  fieldOfStudy,
  institution,
  institutionUrl,
  "institutionLogoUrl": institutionLogo.asset->url,
  location,
  startDate,
  endDate,
  isCurrent,
  grade,
  description,
  achievements,
  order
}`

// Skills
export const skillsQuery = `*[_type == "skill"] | order(order asc, proficiency desc){
  _id,
  name,
  category,
  "iconUrl": icon.asset->url,
  proficiency,
  yearsOfExperience,
  description,
  isFeatured,
  order
}`

// Knowledges
export const knowledgesQuery = `*[_type == "knowledge"] | order(order asc){
  _id,
  title,
  category,
  "iconUrl": icon.asset->url,
  description,
  order
}`

// Languages
export const languagesQuery = `*[_type == "language"] | order(order asc){
  _id,
  name,
  nativeName,
  proficiency,
  proficiencyPercentage,
  "flagUrl": flag.asset->url,
  order
}`

// Portfolios
export const allPortfoliosQuery = `*[_type == "portfolio"] | order(order asc, completionDate desc){
  _id,
  title,
  slug,
  excerpt,
  "imageUrl": featuredImage.asset->url,
  category,
  technologies,
  liveUrl,
  sourceUrl,
  isFeatured,
  order
}`

export const featuredPortfoliosQuery = `*[_type == "portfolio" && isFeatured == true] | order(order asc)[0...6]{
  _id,
  title,
  slug,
  excerpt,
  "imageUrl": featuredImage.asset->url,
  category,
  technologies
}`

export const portfolioBySlugQuery = `*[_type == "portfolio" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  excerpt,
  description,
  "imageUrl": featuredImage.asset->url,
  "gallery": gallery[]{
    "url": asset->url,
    "alt": alt
  },
  category,
  technologies,
  liveUrl,
  sourceUrl,
  client,
  completionDate,
  seo
}`

export const allPortfolioSlugsQuery = `*[_type == "portfolio"]{ "slug": slug.current }`

// Posts
export const allPostsQuery = `*[_type == "post" && isPublished == true] | order(publishedAt desc){
  _id,
  title,
  slug,
  excerpt,
  "imageUrl": featuredImage.asset->url,
  categories,
  tags,
  publishedAt,
  readingTime
}`

export const featuredPostsQuery = `*[_type == "post" && isPublished == true && isFeatured == true] | order(publishedAt desc)[0...3]{
  _id,
  title,
  slug,
  excerpt,
  "imageUrl": featuredImage.asset->url,
  categories,
  publishedAt,
  readingTime
}`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  excerpt,
  content,
  "imageUrl": featuredImage.asset->url,
  categories,
  tags,
  publishedAt,
  readingTime,
  seo
}`

export const allPostSlugsQuery = `*[_type == "post" && isPublished == true]{ "slug": slug.current }`

// Recommendations
export const recommendationsQuery = `*[_type == "recommendation"] | order(order asc, date desc){
  _id,
  authorName,
  authorTitle,
  authorCompany,
  "authorImageUrl": authorImage.asset->url,
  authorLinkedIn,
  relationship,
  content,
  date,
  isFeatured,
  order
}`

export const featuredRecommendationsQuery = `*[_type == "recommendation" && isFeatured == true] | order(order asc)[0...4]{
  _id,
  authorName,
  authorTitle,
  authorCompany,
  "authorImageUrl": authorImage.asset->url,
  content
}`

// Coding Profiles
export const codingProfilesQuery = `*[_type == "coding"] | order(order asc){
  _id,
  platform,
  customPlatformName,
  username,
  profileUrl,
  "iconUrl": icon.asset->url,
  stats,
  description,
  isFeatured,
  order
}`
