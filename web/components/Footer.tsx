'use client'

import { motion } from 'framer-motion'
import { Codepen, Github, Linkedin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com/in/hamidreza-amini-dev/' , icon: <Linkedin /> },
    { name: 'GitHub', href: 'https://github.com/hramini', icon: <Github /> },
    { name: 'CodePen', href: 'https://codepen.io/hramini' , icon: <Codepen /> },
  ]

  return (
    <footer className="border-t-2 border-black bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.h3
              className="text-2xl font-black tracking-tighter"
              whileHover={{ scale: 1.02 }}
            >
              <img src="/images/logo.png" alt="Hamidreza Amini" className='h-8' />
            </motion.h3>
            <p className="mt-4 max-w-sm text-gray-600">
              Building digital experiences with passion and precision.
              Let&apos;s create something amazing together.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center border-2 border-black text-xs font-bold"
                  whileHover={{
                    backgroundColor: '#000',
                    color: '#fff',
                    scale: 1.1,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.icon}
                  {/* {link.name.charAt(0)} */}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-wider">Navigation</h4>
            <ul className="mt-4 space-y-3">
              {['Home', 'About', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="group relative inline-block text-sm text-gray-600"
                  >
                    <motion.span whileHover={{ x: 5 }} className="inline-block">
                      {item}
                    </motion.span>
                    <span className="absolute left-0 bottom-0 h-px w-0 bg-black transition-all group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-wider">Get in Touch</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:hello@hramini.com"
                  className="text-sm text-gray-600 hover:text-black"
                >
                  me@hramini.com
                </a>
              </li>
              <li>
                <span className="text-sm text-gray-600">Shiraz, Iran</span>
              </li>
            </ul>

            <motion.a
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border-2 border-black px-4 py-2 text-sm font-bold"
              whileHover={{
                backgroundColor: '#000',
                color: '#fff',
              }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t-2 border-black pt-8 md:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Hamidreza Amini. All rights reserved.
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm font-bold"
            whileHover={{ y: -2 }}
          >
            Back to Top
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </motion.svg>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
