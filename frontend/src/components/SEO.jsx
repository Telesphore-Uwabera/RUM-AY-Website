// src/components/SEO.jsx
import React from 'react'
import { Helmet } from 'react-helmet-async'

const SITE_NAME = 'Adventist Youth Rwanda Union Mission'
const BASE_URL = 'https://rum-ay-website.vercel.app'
const DEFAULT_IMAGE = `${BASE_URL}/Bible.webp`

export default function SEO({
  title = SITE_NAME,
  description = 'Discover Adventist Youth Rwanda – events, devotions, clubs, resources, and leadership insights for youth ministry across the Rwanda Union Mission.',
  url = BASE_URL,
  type = 'website',
  image = DEFAULT_IMAGE,
  keywords = [
    'Adventist Youth Rwanda',
    'RUM AY',
    'Rwanda Union Mission Youth',
    'Christian youth ministry',
    'Pathfinders',
    'Adventurers',
    'Master Guide',
    'Ambassadors Rwanda',
    'PCM Rwanda',
  ],
  locale = 'en_US',
  jsonLd,
  children,
}) {
  const pageTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
  const canonicalUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="author" content="Adventist Youth Rwanda Union Mission" />
      <meta name="publisher" content="Adventist Youth Rwanda Union Mission" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* PWA */}
      <meta name="theme-color" content="#003366" />
      <link rel="manifest" href="/site.webmanifest" />

      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}

      {children}
    </Helmet>
  )
}

