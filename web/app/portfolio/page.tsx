import { Metadata } from 'next'
import { PortfolioCard } from '@/components'
import { getAllPortfolios } from '@/lib/sanity/services'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore my projects and work',
}

export default async function PortfolioPage() {
  const portfolios = await getAllPortfolios()

  return (
    <>
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Portfolio</h1>
          <p className="mt-4 text-lg text-gray-600">
            A collection of projects I&apos;ve worked on.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolios && portfolios.length > 0 ? (
              portfolios.map((item: {
                _id: string
                title: string
                slug: { current: string }
                excerpt?: string
                category?: string
                technologies?: string[]
                imageUrl?: string
              }) => (
                <PortfolioCard
                  key={item._id}
                  title={item.title}
                  slug={item.slug.current}
                  excerpt={item.excerpt}
                  category={item.category}
                  technologies={item.technologies}
                  imageUrl={item.imageUrl}
                />
              ))
            ) : (
              <>
                <PortfolioCard
                  title="E-commerce Platform"
                  slug="ecommerce-platform"
                  excerpt="A full-featured online shopping platform with modern design."
                  category="Web Application"
                  technologies={['Next.js', 'TypeScript', 'Stripe']}
                />
                <PortfolioCard
                  title="Task Management App"
                  slug="task-management"
                  excerpt="Collaborative task management tool for remote teams."
                  category="Web Application"
                  technologies={['React', 'Node.js', 'MongoDB']}
                />
                <PortfolioCard
                  title="Portfolio Website"
                  slug="portfolio-website"
                  excerpt="Personal portfolio showcasing creative work."
                  category="Website"
                  technologies={['Gatsby', 'GraphQL', 'Sanity']}
                />
                <PortfolioCard
                  title="Mobile Banking App"
                  slug="mobile-banking"
                  excerpt="Secure and intuitive banking application for iOS and Android."
                  category="Mobile Application"
                  technologies={['React Native', 'Node.js', 'PostgreSQL']}
                />
                <PortfolioCard
                  title="Real Estate Platform"
                  slug="real-estate"
                  excerpt="Property listing and search platform with virtual tours."
                  category="Web Application"
                  technologies={['Vue.js', 'Laravel', 'MySQL']}
                />
                <PortfolioCard
                  title="Social Media Dashboard"
                  slug="social-dashboard"
                  excerpt="Analytics dashboard for social media management."
                  category="Web Application"
                  technologies={['React', 'D3.js', 'Python']}
                />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
