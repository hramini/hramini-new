'use client';

import {
  AnimatedText,
  BlogCard,
  FadeIn,
  FloatingShape,
  GeometricDecor,
  HoverCard,
  MagneticButton,
  Marquee,
  PortfolioCard,
  Section,
  SkillBar,
  StaggerContainer,
  StaggerItem,
  TimelineItem,
} from '@/components';
import { motion } from 'framer-motion';
import { Image } from 'next-sanity/image';

interface MainInfo {
  name?: string;
  title?: string;
  bio?: string;
  socialLinks?: { platform: string; url: string }[];
  profileImageUrl?: string;
}

interface Experience {
  _id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  technologies?: string[];
}

interface Education {
  _id: string;
  degree: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  fieldOfStudy?: string;
}

interface Skill {
  _id: string;
  name: string;
  proficiency?: number;
}

interface Knowledge {
  _id: string;
  title: string;
}

interface Language {
  _id: string;
  name: string;
  proficiency: string;
  proficiencyPercentage?: number;
}

interface Portfolio {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  category?: string;
  technologies?: string[];
}

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt?: string;
  readingTime?: number;
  categories?: string[];
}

interface Recommendation {
  _id: string;
  authorName: string;
  authorTitle?: string;
  content: string;
}

interface HomePageClientProps {
  mainInfo: MainInfo | null;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  knowledges: Knowledge[];
  languages: Language[];
  portfolios: Portfolio[];
  posts: Post[];
  recommendations: Recommendation[];
}

const techStack = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'Tailwind CSS',
  'Sanity',
  'GraphQL',
  'PostgreSQL',
];

export default function HomePageClient({
  mainInfo,
  experiences,
  educations,
  skills,
  knowledges,
  languages,
  portfolios,
  posts,
  recommendations,
}: HomePageClientProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen border-b-2 border-black bg-white pt-20 overflow-hidden">
        {/* Decorative Elements */}
        <FloatingShape
          type="square"
          size={60}
          className="top-32 left-10 text-black opacity-10 hidden md:block"
        />
        <FloatingShape
          type="circle"
          size={80}
          className="top-40 right-20 text-black"
        />
        <FloatingShape
          type="cross"
          size={40}
          className="bottom-40 left-1/4 text-black opacity-20"
        />
        <GeometricDecor
          variant="dots"
          className="top-32 right-10 text-gray-300"
        />
        <GeometricDecor
          variant="corner"
          className="bottom-20 left-10 text-black"
        />

        {/* Grid Pattern Background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-32">
          <div>
            <FadeIn delay={0.2}>
              <motion.p
                className="inline-block border-2 border-black px-4 py-1 text-sm font-bold uppercase tracking-wider"
                whileHover={{ backgroundColor: '#000', color: '#fff' }}
              >
                {mainInfo?.title || 'Software Developer'}
              </motion.p>
            </FadeIn>

            <h1 className="mt-6 text-5xl font-black leading-[0.9] tracking-tighter md:text-7xl lg:text-8xl">
              <AnimatedText
                text={mainInfo?.name || 'Hamidreza Amini'}
                delay={0.4}
              />
            </h1>

            <FadeIn delay={0.8}>
              <p className="mt-8 max-w-lg text-xl text-gray-600 leading-relaxed">
                {mainInfo?.bio ||
                  'Building digital experiences with passion and precision. Crafting elegant solutions to complex problems.'}
              </p>
            </FadeIn>

            <FadeIn delay={1}>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton href="/contact" variant="primary">
                  Get in Touch
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticButton>
                <MagneticButton href="/portfolio" variant="outline">
                  View Work
                </MagneticButton>
              </div>
            </FadeIn>

            {/* Social Links */}
            {mainInfo?.socialLinks && mainInfo.socialLinks.length > 0 ? (
              <FadeIn delay={1.2}>
                <div className="mt-10 flex gap-6">
                  {mainInfo.socialLinks.map((link) => (
                    <motion.a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative text-sm font-bold uppercase tracking-wider text-gray-400"
                      whileHover={{ color: '#000' }}
                    >
                      {link.platform}
                      <motion.span
                        className="absolute -bottom-1 left-0 h-0.5 bg-black"
                        initial={{ width: 0 }}
                        whileHover={{ width: '100%' }}
                      />
                    </motion.a>
                  ))}
                </div>
              </FadeIn>
            ) : null}
          </div>

          <FadeIn direction="left" delay={0.6}>
            <div className="relative flex justify-center md:justify-end">
              {/* Profile Image Container */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background decorations */}
                <motion.div
                  className="absolute -top-4 -left-4 h-full w-full border-2 border-black bg-black"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -8, y: -8 }}
                  transition={{ delay: 1, duration: 0.5 }}
                />
                <motion.div
                  className="absolute -top-2 -left-2 h-full w-full border-2 border-black bg-gray-100"
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: -4, y: -4 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                />

                {/* Main image container */}
                <div className="relative h-80 w-80 border-2 border-black bg-white overflow-hidden md:h-96 md:w-96">
                  {mainInfo?.profileImageUrl ? (
                    <Image
                      src={mainInfo.profileImageUrl}
                      alt={mainInfo.name || 'Hamidreza Amini'}
                      width={384}
                      height={384}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 200 200"
                      className="h-full w-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="200" height="200" fill="#f5f5f5" />
                      <motion.circle
                        cx="100"
                        cy="70"
                        r="35"
                        fill="#000"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                      />
                      <motion.path
                        d="M100 115 C 50 115, 30 160, 30 200 L 170 200 C 170 160, 150 115, 100 115"
                        fill="#000"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                      />
                    </svg>
                  )}

                  {/* Overlay pattern */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #000 10px, #000 11px)`,
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </FadeIn>
        </div>

        {/* Scrolling Tech Stack */}
        <div className="border-t-2 border-black bg-black py-4 text-white">
          <Marquee
            items={techStack}
            speed={25}
            separator="+"
            className="text-lg font-bold"
          />
        </div>
      </section>

      {/* Experience Section */}
      <Section title="Experience" className="relative bg-white">
        <GeometricDecor
          variant="lines"
          className="top-20 right-10 text-gray-200"
        />

        <div className="max-w-3xl">
          <StaggerContainer staggerDelay={0.15}>
            {experiences && experiences.length > 0 ? (
              experiences.map((exp) => (
                <StaggerItem key={exp._id}>
                  <TimelineItem
                    title={exp.title}
                    subtitle={exp.company}
                    location={exp.location}
                    startDate={exp.startDate}
                    endDate={exp.endDate}
                    isCurrent={exp.isCurrent}
                    tags={exp.technologies}
                  />
                </StaggerItem>
              ))
            ) : (
              <>
                <StaggerItem>
                  <TimelineItem
                    title="Senior Software Developer"
                    subtitle="Tech Company"
                    location="Remote"
                    startDate="2022-01-01"
                    isCurrent={true}
                    tags={['React', 'TypeScript', 'Node.js']}
                  />
                </StaggerItem>
                <StaggerItem>
                  <TimelineItem
                    title="Software Developer"
                    subtitle="Another Company"
                    location="Tehran, Iran"
                    startDate="2019-06-01"
                    endDate="2021-12-31"
                    tags={['Vue.js', 'PHP', 'MySQL']}
                  />
                </StaggerItem>
              </>
            )}
          </StaggerContainer>
        </div>
      </Section>

      {/* Education Section */}
      <Section title="Education" className="relative bg-gray-50">
        <FloatingShape
          type="triangle"
          size={50}
          className="top-20 right-20 text-black opacity-10"
        />

        <div className="max-w-3xl">
          <StaggerContainer staggerDelay={0.15}>
            {educations && educations.length > 0 ? (
              educations.map((edu) => (
                <StaggerItem key={edu._id}>
                  <TimelineItem
                    title={edu.degree}
                    subtitle={edu.institution}
                    location={edu.location}
                    startDate={edu.startDate}
                    endDate={edu.endDate}
                    isCurrent={edu.isCurrent}
                    description={edu.fieldOfStudy}
                  />
                </StaggerItem>
              ))
            ) : (
              <StaggerItem>
                <TimelineItem
                  title="Bachelor of Computer Science"
                  subtitle="University of Technology"
                  location="Tehran, Iran"
                  startDate="2015-09-01"
                  endDate="2019-06-01"
                  description="Computer Science"
                />
              </StaggerItem>
            )}
          </StaggerContainer>
        </div>
      </Section>

      {/* Skills Section */}
      <Section title="Skills" className="relative bg-white overflow-hidden">
        <GeometricDecor
          variant="grid"
          className="-right-10 top-10 text-black opacity-30"
        />

        <StaggerContainer
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
          staggerDelay={0.1}
        >
          {skills && skills.length > 0 ? (
            skills.map((skill) => (
              <StaggerItem key={skill._id}>
                <SkillBar
                  name={skill.name}
                  percentage={skill.proficiency || 80}
                />
              </StaggerItem>
            ))
          ) : (
            <>
              {[
                { name: 'JavaScript / TypeScript', percentage: 95 },
                { name: 'React / Next.js', percentage: 90 },
                { name: 'Node.js', percentage: 85 },
                { name: 'CSS / Tailwind', percentage: 90 },
                { name: 'Git / DevOps', percentage: 80 },
                { name: 'Database Design', percentage: 75 },
              ].map((skill, index) => (
                <StaggerItem key={index}>
                  <SkillBar name={skill.name} percentage={skill.percentage} />
                </StaggerItem>
              ))}
            </>
          )}
        </StaggerContainer>
      </Section>

      {/* Knowledge Section */}
      <Section title="Knowledge" className="relative bg-gray-50">
        <StaggerContainer
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          staggerDelay={0.05}
        >
          {knowledges && knowledges.length > 0 ? (
            knowledges.map((knowledge) => (
              <StaggerItem key={knowledge._id}>
                <HoverCard className="p-6 text-center">
                  <span className="text-sm font-bold">{knowledge.title}</span>
                </HoverCard>
              </StaggerItem>
            ))
          ) : (
            <>
              {[
                'Agile/Scrum',
                'REST APIs',
                'GraphQL',
                'CI/CD',
                'TDD',
                'UI/UX Design',
                'Performance Optimization',
                'Security Best Practices',
              ].map((item) => (
                <StaggerItem key={item}>
                  <HoverCard className="p-6 text-center">
                    <span className="text-sm font-bold">{item}</span>
                  </HoverCard>
                </StaggerItem>
              ))}
            </>
          )}
        </StaggerContainer>
      </Section>

      {/* Languages Section */}
      <Section title="Languages" className="bg-white">
        <StaggerContainer
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          staggerDelay={0.15}
        >
          {languages && languages.length > 0 ? (
            languages.map((lang) => (
              <StaggerItem key={lang._id}>
                <HoverCard className="p-8">
                  <h3 className="text-xl font-black">{lang.name}</h3>
                  <p className="mt-2 text-sm text-gray-500 capitalize">
                    {lang.proficiency}
                  </p>
                  {lang.proficiencyPercentage ? (
                    <div className="mt-4 h-2 w-full bg-gray-100 overflow-hidden">
                      <motion.div
                        className="h-2 bg-black"
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${lang.proficiencyPercentage}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  ) : null}
                </HoverCard>
              </StaggerItem>
            ))
          ) : (
            <>
              {[
                { name: 'Persian', proficiency: 'Native', percentage: 100 },
                { name: 'English', proficiency: 'Fluent', percentage: 90 },
                { name: 'German', proficiency: 'Basic', percentage: 30 },
              ].map((lang, index) => (
                <StaggerItem key={index}>
                  <HoverCard className="p-8">
                    <h3 className="text-xl font-black">{lang.name}</h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {lang.proficiency}
                    </p>
                    <div className="mt-4 h-2 w-full bg-gray-100 overflow-hidden">
                      <motion.div
                        className="h-2 bg-black"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          ease: 'easeOut',
                          delay: index * 0.1,
                        }}
                      />
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </>
          )}
        </StaggerContainer>
      </Section>

      {/* Featured Work Section */}
      <section className="relative border-y-2 border-black bg-white py-20 overflow-hidden">
        <FloatingShape
          type="square"
          size={100}
          className="-right-10 top-20 text-black opacity-5"
        />

        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <motion.span
                  className="text-sm font-bold uppercase tracking-wider text-gray-400"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  Selected Projects
                </motion.span>
                <h2 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
                  Featured Work
                </h2>
              </div>
              <MagneticButton href="/portfolio" variant="outline">
                View All
              </MagneticButton>
            </div>
          </FadeIn>

          <StaggerContainer
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            staggerDelay={0.15}
          >
            {portfolios && portfolios.length > 0 ? (
              portfolios.map((item) => (
                <StaggerItem key={item._id}>
                  <PortfolioCard
                    title={item.title}
                    slug={item.slug.current}
                    excerpt={item.excerpt}
                    category={item.category}
                    technologies={item.technologies}
                  />
                </StaggerItem>
              ))
            ) : (
              <>
                {[
                  {
                    title: 'E-commerce Platform',
                    slug: 'ecommerce-platform',
                    excerpt:
                      'A full-featured online shopping platform with modern design.',
                    category: 'Web Application',
                    technologies: ['Next.js', 'TypeScript', 'Stripe'],
                  },
                  {
                    title: 'Task Management App',
                    slug: 'task-management',
                    excerpt:
                      'Collaborative task management tool for remote teams.',
                    category: 'Web Application',
                    technologies: ['React', 'Node.js', 'MongoDB'],
                  },
                  {
                    title: 'Portfolio Website',
                    slug: 'portfolio-website',
                    excerpt: 'Personal portfolio showcasing creative work.',
                    category: 'Website',
                    technologies: ['Gatsby', 'GraphQL', 'Sanity'],
                  },
                ].map((item, index) => (
                  <StaggerItem key={index}>
                    <PortfolioCard
                      title={item.title}
                      slug={item.slug}
                      excerpt={item.excerpt}
                      category={item.category}
                      technologies={item.technologies}
                    />
                  </StaggerItem>
                ))}
              </>
            )}
          </StaggerContainer>
        </div>
      </section>

      {/* Recommendations Section */}
      {recommendations && recommendations.length > 0 ? (
        <Section title="Recommendations" className="bg-gray-50">
          <StaggerContainer
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
            staggerDelay={0.2}
          >
            {recommendations.map((rec) => (
              <StaggerItem key={rec._id}>
                <motion.blockquote
                  className="relative border-l-4 border-black bg-white p-8 shadow-[4px_4px_0_0_#000]"
                  whileHover={{ y: -4 }}
                >
                  <svg
                    className="absolute top-4 right-4 h-8 w-8 text-gray-200"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    &ldquo;{rec.content}&rdquo;
                  </p>
                  <footer className="mt-6">
                    <p className="font-black">{rec.authorName}</p>
                    {rec.authorTitle ? (
                      <p className="text-sm text-gray-500">{rec.authorTitle}</p>
                    ) : null}
                  </footer>
                </motion.blockquote>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Section>
      ) : null}

      {/* Latest Posts Section */}
      <section className="relative border-t-2 border-black bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <motion.span
                  className="text-sm font-bold uppercase tracking-wider text-gray-400"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  From the Blog
                </motion.span>
                <h2 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
                  Latest Posts
                </h2>
              </div>
              <MagneticButton href="/blog" variant="outline">
                View All
              </MagneticButton>
            </div>
          </FadeIn>

          <StaggerContainer
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            staggerDelay={0.15}
          >
            {posts && posts.length > 0 ? (
              posts.map((post) => (
                <StaggerItem key={post._id}>
                  <BlogCard
                    title={post.title}
                    slug={post.slug.current}
                    excerpt={post.excerpt}
                    publishedAt={post.publishedAt}
                    readingTime={post.readingTime}
                    categories={post.categories}
                  />
                </StaggerItem>
              ))
            ) : (
              <>
                {[
                  {
                    title: 'Building Scalable React Applications',
                    slug: 'building-scalable-react',
                    excerpt:
                      'Best practices for creating maintainable React codebases.',
                    publishedAt: '2024-01-15',
                    readingTime: 8,
                    categories: ['React', 'Architecture'],
                  },
                  {
                    title: 'The Future of Web Development',
                    slug: 'future-web-development',
                    excerpt:
                      'Exploring upcoming trends and technologies in web development.',
                    publishedAt: '2024-01-10',
                    readingTime: 5,
                    categories: ['Web Dev', 'Trends'],
                  },
                  {
                    title: 'TypeScript Tips and Tricks',
                    slug: 'typescript-tips',
                    excerpt:
                      'Advanced TypeScript patterns to improve your code.',
                    publishedAt: '2024-01-05',
                    readingTime: 6,
                    categories: ['TypeScript'],
                  },
                ].map((post, index) => (
                  <StaggerItem key={index}>
                    <BlogCard
                      title={post.title}
                      slug={post.slug}
                      excerpt={post.excerpt}
                      publishedAt={post.publishedAt}
                      readingTime={post.readingTime}
                      categories={post.categories}
                    />
                  </StaggerItem>
                ))}
              </>
            )}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative border-t-2 border-black bg-black py-32 text-white overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
            animate={{
              backgroundPosition: ['0px 0px', '40px 40px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <motion.span
              className="inline-block border border-white/30 px-4 py-1 text-sm font-medium uppercase tracking-wider"
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              Available for new projects
            </motion.span>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="mt-8 text-4xl font-black tracking-tight md:text-6xl">
              Let&apos;s Work Together
            </h2>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="mt-6 text-xl text-gray-400">
              Have a project in mind? I&apos;d love to hear about it.
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="mt-10">
              <motion.a
                href="/contact"
                className="group inline-flex items-center gap-3 border-2 border-white bg-white px-10 py-5 text-lg font-bold text-black"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: 'transparent',
                  color: '#fff',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get in Touch</span>
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </motion.svg>
              </motion.a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
