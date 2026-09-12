import type { Metadata } from 'next'
import {
  getEducations,
  getExperiences,
  getFeaturedPortfolios,
  getFeaturedPosts,
  getKnowledges,
  getLanguages,
  getMainInfo,
  getRecommendations,
  getSkills,
} from '@/lib/sanity/services';
import HomePageClient from './HomePageClient';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, OG_IMAGE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    firstName: 'Hamidreza',
    lastName: 'Amini',
    username: 'hramini',
  },
};

const mockData = {
  mainInfo: {
    name: 'Hamidreza Amini',
    title: 'Software Developer',
    bio: 'Building digital experiences with passion and precision. Crafting elegant solutions to complex problems.',
    socialLinks: [
      { platform: 'GitHub', url: 'https://github.com' },
      { platform: 'LinkedIn', url: 'https://linkedin.com' },
    ],
    profileImageUrl: undefined,
  },
  // Stints must be written newest-first by hand here — unlike the real data, mockData
  // doesn't pass through experiencesQuery's `order(startDate desc)`. The first entry is
  // deliberately multi-stint so the grouped layout is exercised in development.
  experiences: [
    {
      _id: 'exp-1',
      company: 'Tech Company',
      companyUrl: 'https://example.com',
      stints: [
        {
          _key: 'stint-1',
          title: 'Senior Software Developer',
          location: 'Berlin, Germany',
          locationType: 'remote' as const,
          employmentType: 'fulltime' as const,
          startDate: '2024-03-01',
          isCurrent: true,
          technologies: ['React', 'TypeScript', 'Node.js'],
        },
        {
          _key: 'stint-2',
          title: 'Software Developer',
          location: 'Berlin, Germany',
          locationType: 'hybrid' as const,
          employmentType: 'contract' as const,
          startDate: '2022-01-01',
          endDate: '2023-04-01',
          technologies: ['React', 'Express'],
        },
      ],
    },
    {
      _id: 'exp-2',
      company: 'Another Company',
      stints: [
        {
          _key: 'stint-1',
          title: 'Software Developer',
          location: 'Tehran, Iran',
          locationType: 'onsite' as const,
          employmentType: 'fulltime' as const,
          startDate: '2019-06-01',
          endDate: '2021-12-31',
          technologies: ['Vue.js', 'PHP', 'MySQL'],
        },
      ],
    },
  ],
  educations: [
    {
      _id: 'edu-1',
      degree: 'Bachelor of Computer Science',
      institution: 'University of Technology',
      location: 'Tehran, Iran',
      startDate: '2015-09-01',
      endDate: '2019-06-01',
      fieldOfStudy: 'Computer Science',
    },
  ],
  skills: [
    { _id: 'skill-1', name: 'JavaScript / TypeScript', proficiency: 95 },
    { _id: 'skill-2', name: 'React / Next.js', proficiency: 90 },
    { _id: 'skill-3', name: 'Node.js', proficiency: 85 },
    { _id: 'skill-4', name: 'CSS / Tailwind', proficiency: 90 },
    { _id: 'skill-5', name: 'Git / DevOps', proficiency: 80 },
    { _id: 'skill-6', name: 'Database Design', proficiency: 75 },
  ],
  knowledges: [
    { _id: 'kn-1', title: 'Agile/Scrum' },
    { _id: 'kn-2', title: 'REST APIs' },
    { _id: 'kn-3', title: 'GraphQL' },
    { _id: 'kn-4', title: 'CI/CD' },
    { _id: 'kn-5', title: 'TDD' },
    { _id: 'kn-6', title: 'UI/UX Design' },
    { _id: 'kn-7', title: 'Performance Optimization' },
    { _id: 'kn-8', title: 'Security Best Practices' },
  ],
  languages: [
    {
      _id: 'lang-1',
      name: 'Persian',
      proficiency: 'Native',
      proficiencyPercentage: 100,
    },
    {
      _id: 'lang-2',
      name: 'English',
      proficiency: 'Fluent',
      proficiencyPercentage: 90,
    },
    {
      _id: 'lang-3',
      name: 'German',
      proficiency: 'Basic',
      proficiencyPercentage: 30,
    },
  ],
  portfolios: [
    {
      _id: 'port-1',
      title: 'E-commerce Platform',
      slug: { current: 'ecommerce-platform' },
      excerpt: 'A full-featured online shopping platform with modern design.',
      category: 'Web Application',
      technologies: ['Next.js', 'TypeScript', 'Stripe'],
    },
    {
      _id: 'port-2',
      title: 'Task Management App',
      slug: { current: 'task-management' },
      excerpt: 'Collaborative task management tool for remote teams.',
      category: 'Web Application',
      technologies: ['React', 'Node.js', 'MongoDB'],
    },
    {
      _id: 'port-3',
      title: 'Portfolio Website',
      slug: { current: 'portfolio-website' },
      excerpt: 'Personal portfolio showcasing creative work.',
      category: 'Website',
      technologies: ['Gatsby', 'GraphQL', 'Sanity'],
    },
  ],
  posts: [
    {
      _id: 'post-1',
      title: 'Building Scalable React Applications',
      slug: { current: 'building-scalable-react' },
      excerpt: 'Best practices for creating maintainable React codebases.',
      publishedAt: '2024-01-15',
      readingTime: 8,
      categories: ['React', 'Architecture'],
    },
    {
      _id: 'post-2',
      title: 'The Future of Web Development',
      slug: { current: 'future-web-development' },
      excerpt: 'Exploring upcoming trends and technologies in web development.',
      publishedAt: '2024-01-10',
      readingTime: 5,
      categories: ['Web Dev', 'Trends'],
    },
    {
      _id: 'post-3',
      title: 'TypeScript Tips and Tricks',
      slug: { current: 'typescript-tips' },
      excerpt: 'Advanced TypeScript patterns to improve your code.',
      publishedAt: '2024-01-05',
      readingTime: 6,
      categories: ['TypeScript'],
    },
  ],
  recommendations: [] as {
    _id: string;
    authorName: string;
    authorTitle?: string;
    content: string;
  }[],
};

async function getPageData() {
  if (process.env.NEXT_PUBLIC_ENVIRONMENT === 'development') {
    return mockData;
  }

  const [
    mainInfo,
    experiences,
    educations,
    skills,
    knowledges,
    languages,
    portfolios,
    posts,
    recommendations,
  ] = await Promise.all([
    getMainInfo(),
    getExperiences(),
    getEducations(),
    getSkills(),
    getKnowledges(),
    getLanguages(),
    getFeaturedPortfolios(),
    getFeaturedPosts(),
    getRecommendations(),
  ]);

  return {
    mainInfo,
    experiences,
    educations,
    skills,
    knowledges,
    languages,
    portfolios,
    posts,
    recommendations,
  };
}

export default async function HomePage() {
  const {
    mainInfo,
    experiences,
    educations,
    skills,
    knowledges,
    languages,
    portfolios,
    posts,
    recommendations,
  } = await getPageData();

  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${SITE_NAME} – Software Developer`,
    description: SITE_DESCRIPTION,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: mainInfo?.name ?? SITE_NAME,
      jobTitle: mainInfo?.title ?? 'Software Developer',
      description: mainInfo?.bio ?? SITE_DESCRIPTION,
      url: SITE_URL,
      image: mainInfo?.profileImageUrl ?? OG_IMAGE_URL,
      email: mainInfo?.email,
      telephone: mainInfo?.phone,
      address: mainInfo?.location
        ? { '@type': 'PostalAddress', addressLocality: mainInfo.location }
        : undefined,
      sameAs: mainInfo?.socialLinks?.map(
        (link: { url: string }) => link.url
      ),
    },
  };

  return (
    <>
      <JsonLd data={profileJsonLd} />
      <HomePageClient
        mainInfo={mainInfo}
        experiences={experiences}
        educations={educations}
        skills={skills}
        knowledges={knowledges}
        languages={languages}
        portfolios={portfolios}
        posts={posts}
        recommendations={recommendations}
      />
    </>
  );
}
