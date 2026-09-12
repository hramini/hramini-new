import { Metadata } from 'next'
import { getContactPage, getMainInfo } from '@/lib/sanity/services'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, SITE_NAME, OG_IMAGE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Hamidreza Amini. Available for freelance projects, collaborations, and full-time opportunities.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/contact`,
    title: `Contact | ${SITE_NAME}`,
    description:
      'Get in touch with Hamidreza Amini. Available for freelance projects, collaborations, and full-time opportunities.',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact | ${SITE_NAME}`,
    description:
      'Get in touch with Hamidreza Amini. Available for freelance projects, collaborations, and full-time opportunities.',
    images: [OG_IMAGE_URL],
  },
}

export default async function ContactPage() {
  const [contactPage, mainInfo] = await Promise.all([
    getContactPage(),
    getMainInfo(),
  ])

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact/#contactpage`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${SITE_NAME}`,
    description:
      contactPage?.description ??
      'Get in touch with Hamidreza Amini. Available for freelance projects, collaborations, and full-time opportunities.',
    mainEntity: { '@id': `${SITE_URL}/#person` },
  }

  return (
    <>
      <JsonLd data={contactJsonLd} />
      {/* Header */}
      <section className="border-b border-black bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {contactPage?.title || 'Contact'}
          </h1>
          {(contactPage?.subtitle || contactPage?.description) && (
            <p className="mt-4 text-lg text-gray-600">
              {contactPage.subtitle || contactPage.description}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold">Get in Touch</h2>
              <p className="mt-4 text-gray-600">
                {contactPage?.description ||
                  "Have a question or want to work together? Feel free to reach out. I'll get back to you as soon as possible."}
              </p>

              <div className="mt-8 space-y-6">
                {(contactPage?.email || mainInfo?.email) && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Email
                    </h3>
                    <a
                      href={`mailto:${contactPage?.email || mainInfo?.email}`}
                      className="mt-2 block text-lg hover:underline"
                    >
                      {contactPage?.email || mainInfo?.email}
                    </a>
                  </div>
                )}

                {(contactPage?.phone || mainInfo?.phone) && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Phone
                    </h3>
                    <a
                      href={`tel:${contactPage?.phone || mainInfo?.phone}`}
                      className="mt-2 block text-lg hover:underline"
                    >
                      {contactPage?.phone || mainInfo?.phone}
                    </a>
                  </div>
                )}

                {(contactPage?.address || mainInfo?.location) && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Location
                    </h3>
                    <p className="mt-2 text-lg">
                      {contactPage?.address || mainInfo?.location}
                    </p>
                  </div>
                )}

                {mainInfo?.socialLinks && mainInfo.socialLinks.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Social
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-4">
                      {mainInfo.socialLinks.map((link: { platform: string; url: string }) => (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-black"
                        >
                          {link.platform}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-2 block w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-2 block w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="mt-2 block w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="mt-2 block w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border-2 border-black bg-black px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
                >
                  {contactPage?.formSettings?.submitButtonText || 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
