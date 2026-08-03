import {
  getAllPortfolioSlugs,
  getPortfolioBySlug,
} from '@/lib/sanity/services';
import { PortableText } from '@portabletext/react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

const PLACEHOLDER_SLUG = '__placeholder__';

export async function generateStaticParams() {
  const slugs = (await getAllPortfolioSlugs()).filter(Boolean);

  if (slugs.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await getPortfolioBySlug(slug);

  if (!portfolio) {
    return { title: 'Project Not Found' };
  }

  return {
    title: portfolio.title,
    description: portfolio.excerpt || portfolio.seo?.metaDescription,
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;

  if (slug === PLACEHOLDER_SLUG) {
    notFound();
  }

  const portfolio = await getPortfolioBySlug(slug);

  if (!portfolio) {
    notFound();
  }

  return (
    <>
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Link
            href="/portfolio"
            className="text-sm font-medium text-gray-500 hover:text-black"
          >
            &larr; Back to Portfolio
          </Link>

          {portfolio.category && (
            <p className="mt-6 text-sm font-medium uppercase tracking-wider text-gray-500">
              {portfolio.category}
            </p>
          )}
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            {portfolio.title}
          </h1>
          {portfolio.excerpt && (
            <p className="mt-4 text-lg text-gray-600">{portfolio.excerpt}</p>
          )}

          {/* Links */}
          <div className="mt-8 flex flex-wrap gap-4">
            {portfolio.liveUrl && (
              <a
                href={portfolio.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                View Live
              </a>
            )}
            {portfolio.sourceUrl && (
              <a
                href={portfolio.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black px-6 py-3 text-sm font-medium transition-colors hover:bg-black hover:text-white"
              >
                View Source
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {portfolio.imageUrl && (
        <section className="border-b border-black bg-gray-100">
          <div className="mx-auto max-w-6xl">
            <div className="relative aspect-video">
              <Image
                src={portfolio.imageUrl}
                alt={portfolio.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          {/* Technologies */}
          {portfolio.technologies && portfolio.technologies.length > 0 && (
            <div className="mb-12">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {portfolio.technologies.map((tech: string) => (
                  <span
                    key={tech}
                    className="border border-black px-3 py-1 text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Project Details */}
          {(portfolio.client || portfolio.completionDate) && (
            <div className="mb-12 grid grid-cols-2 gap-8 border-t border-gray-200 pt-8">
              {portfolio.client && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Client
                  </h3>
                  <p className="mt-1">{portfolio.client}</p>
                </div>
              )}
              {portfolio.completionDate && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Completed
                  </h3>
                  <p className="mt-1">
                    {new Date(portfolio.completionDate).toLocaleDateString(
                      'en-US',
                      {
                        month: 'long',
                        year: 'numeric',
                      }
                    )}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          {portfolio.description && (
            <div className="prose prose-lg max-w-none">
              <PortableText value={portfolio.description} />
            </div>
          )}

          {/* Gallery */}
          {portfolio.gallery && portfolio.gallery.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider">
                Gallery
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {portfolio.gallery.map(
                  (image: { url: string; alt?: string }, index: number) => (
                    <div
                      key={index}
                      className="relative aspect-video border border-gray-200"
                    >
                      <Image
                        src={image.url}
                        alt={
                          image.alt ||
                          `${portfolio.title} screenshot ${index + 1}`
                        }
                        fill
                        className="object-cover"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-black bg-gray-50 py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Link
            href="/portfolio"
            className="inline-block border-2 border-black px-6 py-3 text-sm font-medium transition-colors hover:bg-black hover:text-white"
          >
            View All Projects
          </Link>
        </div>
      </section>
    </>
  );
}
