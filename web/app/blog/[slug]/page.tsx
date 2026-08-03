import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { getPostBySlug, getAllPostSlugs } from '@/lib/sanity/services'

interface Props {
  params: Promise<{ slug: string }>
}

const PLACEHOLDER_SLUG = '__placeholder__'

export async function generateStaticParams() {
  const slugs = (await getAllPostSlugs()).filter(Boolean)

  if (slugs.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }]
  }

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.excerpt || post.seo?.metaDescription,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params

  if (slug === PLACEHOLDER_SLUG) {
    notFound()
  }

  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <>
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Link
            href="/blog"
            className="text-sm font-medium text-gray-500 hover:text-black"
          >
            &larr; Back to Blog
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-500">
            {post.publishedAt && <time>{formatDate(post.publishedAt)}</time>}
            {post.readingTime && (
              <>
                <span>&bull;</span>
                <span>{post.readingTime} min read</span>
              </>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-4 text-lg text-gray-600">{post.excerpt}</p>
          )}

          {post.categories && post.categories.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.categories.map((cat: string) => (
                <span
                  key={cat}
                  className="bg-black px-3 py-1 text-sm text-white"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Image */}
      {post.imageUrl && (
        <section className="border-b border-black bg-gray-100">
          <div className="mx-auto max-w-6xl">
            <div className="relative aspect-video">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <article className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          {post.content ? (
            <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-black prose-a:underline prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-pre:border prose-pre:border-black prose-pre:bg-gray-900 prose-img:border prose-img:border-gray-200">
              <PortableText value={post.content} />
            </div>
          ) : (
            <div className="prose prose-lg max-w-none">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat.
              </p>
              <h2>Getting Started</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt mollit
                anim id est laborum.
              </p>
              <pre>
                <code>{`const greeting = "Hello, World!";
console.log(greeting);`}</code>
              </pre>
              <h2>Key Concepts</h2>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae vitae
                dicta sunt explicabo.
              </p>
              <ul>
                <li>First important point to consider</li>
                <li>Second key aspect of the implementation</li>
                <li>Third crucial element to understand</li>
              </ul>
              <h2>Conclusion</h2>
              <p>
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                aut fugit, sed quia consequuntur magni dolores eos qui ratione
                voluptatem sequi nesciunt.
              </p>
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 border-t border-gray-200 pt-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                Tags
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="border border-gray-300 px-3 py-1 text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Navigation */}
      <section className="border-t border-black bg-gray-50 py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Link
            href="/blog"
            className="inline-block border-2 border-black px-6 py-3 text-sm font-medium transition-colors hover:bg-black hover:text-white"
          >
            View All Posts
          </Link>
        </div>
      </section>
    </>
  )
}
