import { Metadata } from 'next'
import { BlogCard } from '@/components'
import { getAllPosts } from '@/lib/sanity/services'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts, tutorials, and insights on software development',
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <>
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Blog</h1>
          <p className="mt-4 text-lg text-gray-600">
            Thoughts, tutorials, and insights on software development.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts && posts.length > 0 ? (
              posts.map((post: {
                _id: string
                title: string
                slug: { current: string }
                excerpt?: string
                publishedAt?: string
                readingTime?: number
                categories?: string[]
                imageUrl?: string
              }) => (
                <BlogCard
                  key={post._id}
                  title={post.title}
                  slug={post.slug.current}
                  excerpt={post.excerpt}
                  publishedAt={post.publishedAt}
                  readingTime={post.readingTime}
                  categories={post.categories}
                  imageUrl={post.imageUrl}
                />
              ))
            ) : (
              <>
                <BlogCard
                  title="Building Scalable React Applications"
                  slug="building-scalable-react"
                  excerpt="Best practices for creating maintainable React codebases."
                  publishedAt="2024-01-15"
                  readingTime={8}
                  categories={['React', 'Architecture']}
                />
                <BlogCard
                  title="The Future of Web Development"
                  slug="future-web-development"
                  excerpt="Exploring upcoming trends and technologies in web development."
                  publishedAt="2024-01-10"
                  readingTime={5}
                  categories={['Web Dev', 'Trends']}
                />
                <BlogCard
                  title="TypeScript Tips and Tricks"
                  slug="typescript-tips"
                  excerpt="Advanced TypeScript patterns to improve your code."
                  publishedAt="2024-01-05"
                  readingTime={6}
                  categories={['TypeScript']}
                />
                <BlogCard
                  title="Introduction to GraphQL"
                  slug="intro-graphql"
                  excerpt="Getting started with GraphQL APIs and best practices."
                  publishedAt="2024-01-01"
                  readingTime={7}
                  categories={['GraphQL', 'API']}
                />
                <BlogCard
                  title="CSS Grid vs Flexbox"
                  slug="css-grid-flexbox"
                  excerpt="When to use CSS Grid and when to use Flexbox."
                  publishedAt="2023-12-28"
                  readingTime={4}
                  categories={['CSS']}
                />
                <BlogCard
                  title="Node.js Performance Tips"
                  slug="nodejs-performance"
                  excerpt="Optimizing your Node.js applications for production."
                  publishedAt="2023-12-20"
                  readingTime={10}
                  categories={['Node.js', 'Performance']}
                />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
