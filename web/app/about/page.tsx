import { Metadata } from 'next'
import { PortableText } from '@portabletext/react'
import { getAboutPage, getMainInfo } from '@/lib/sanity/services'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, SITE_NAME, OG_IMAGE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Hamidreza Amini – his journey, skills, and passion for building modern web experiences.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    type: 'profile',
    url: `${SITE_URL}/about`,
    title: `About | ${SITE_NAME}`,
    description:
      'Learn more about Hamidreza Amini – his journey, skills, and passion for building modern web experiences.',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About | ${SITE_NAME}`,
    description:
      'Learn more about Hamidreza Amini – his journey, skills, and passion for building modern web experiences.',
    images: [OG_IMAGE_URL],
  },
}

export default async function AboutPage() {
  const [aboutPage, mainInfo] = await Promise.all([
    getAboutPage(),
    getMainInfo(),
  ])

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about/#aboutpage`,
    url: `${SITE_URL}/about`,
    name: `About ${SITE_NAME}`,
    description:
      aboutPage?.subtitle ??
      'Learn more about Hamidreza Amini – his journey, skills, and passion for web development.',
    mainEntity: { '@id': `${SITE_URL}/#person` },
  }

  return (
    <>
      <JsonLd data={aboutJsonLd} />
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {aboutPage?.title || 'About Me'}
          </h1>
          {aboutPage?.subtitle && (
            <p className="mt-4 text-lg text-gray-600">{aboutPage.subtitle}</p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {/* Sidebar Info */}
            <aside className="md:col-span-1">
              <div className="sticky top-8 space-y-8">
                {/* Profile Image Placeholder */}
                <div className="aspect-square border-2 border-black bg-gray-100">
                  <svg
                    viewBox="0 0 200 200"
                    className="h-full w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="200" height="200" fill="#f5f5f5" />
                    <circle cx="100" cy="70" r="35" fill="#000" />
                    <path
                      d="M100 115 C 50 115, 30 160, 30 200 L 170 200 C 170 160, 150 115, 100 115"
                      fill="#000"
                    />
                  </svg>
                </div>

                <div>
                  <h2 className="font-bold">{mainInfo?.name || 'Hamidreza Amini'}</h2>
                  <p className="text-sm text-gray-500">{mainInfo?.title || 'Software Developer'}</p>
                </div>

                {mainInfo?.location && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Location
                    </h3>
                    <p className="mt-1">{mainInfo.location}</p>
                  </div>
                )}

                {mainInfo?.email && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Email
                    </h3>
                    <a
                      href={`mailto:${mainInfo.email}`}
                      className="mt-1 block text-black hover:underline"
                    >
                      {mainInfo.email}
                    </a>
                  </div>
                )}

                {mainInfo?.socialLinks && mainInfo.socialLinks.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Connect
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {mainInfo.socialLinks.map((link: { platform: string; url: string }) => (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-600 hover:text-black"
                        >
                          {link.platform}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* Main Content */}
            <div className="md:col-span-2">
              {aboutPage?.content ? (
                <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight">
                  <PortableText value={aboutPage.content} />
                </div>
              ) : (
                <div className="prose prose-lg max-w-none">
                  <p>
                    Hello! I&apos;m a passionate software developer with a love for
                    creating elegant, efficient, and user-friendly digital
                    experiences. With years of experience in web development,
                    I&apos;ve had the opportunity to work on a wide range of projects,
                    from small business websites to large-scale enterprise
                    applications.
                  </p>

                  <h2>My Journey</h2>
                  <p>
                    My journey into software development began when I wrote my
                    first line of code. Since then, I&apos;ve been constantly learning
                    and evolving, keeping up with the latest technologies and best
                    practices in the industry.
                  </p>

                  <h2>What I Do</h2>
                  <p>
                    I specialize in building modern web applications using
                    cutting-edge technologies. My expertise includes:
                  </p>
                  <ul>
                    <li>Frontend development with React, Next.js, and Vue.js</li>
                    <li>Backend development with Node.js and Python</li>
                    <li>Database design and management</li>
                    <li>DevOps and cloud infrastructure</li>
                    <li>UI/UX design principles</li>
                  </ul>

                  <h2>Beyond Code</h2>
                  <p>
                    When I&apos;m not coding, you&apos;ll find me exploring new
                    technologies, contributing to open-source projects, or sharing
                    my knowledge through blog posts and mentoring. I believe in the
                    power of community and continuous learning.
                  </p>

                  <h2>Let&apos;s Connect</h2>
                  <p>
                    I&apos;m always open to new opportunities and collaborations. If
                    you have an interesting project or just want to say hello, feel
                    free to reach out!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-black bg-black py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Want to work together?</h2>
          <p className="mt-4 text-gray-400">
            I&apos;m always interested in new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block border-2 border-white px-6 py-3 text-sm font-medium transition-colors hover:bg-white hover:text-black"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </>
  )
}

