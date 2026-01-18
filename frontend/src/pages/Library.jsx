import React from 'react'
import LibraryManagement from '../components/LibraryManagement'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { BookOpenIcon } from '@heroicons/react/24/outline'

const Library = () => {
  return (
    <>
      <SEO
        title="Digital AY Library – Books & Resources"
        description="Access Adventist Youth Rwanda's digital library filled with devotionals, training manuals, and youth ministry resources available for online reading."
        url="/library"
        keywords={[
          'Adventist Youth library',
          'RUM AY digital books',
          'Seventh-day Adventist youth resources',
          'Christian youth library Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Adventist Youth Rwanda Library',
          description:
            'Browse Adventist Youth Rwanda Union Mission digital resources, training manuals, and devotional materials.',
          url: 'https://rum-ay-website.vercel.app/library',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PageHero 
          title="Digital Library"
          subtitle="Access devotionals, training manuals, and youth ministry resources available for online reading."
          backgroundImage="/Bible.webp"
          icon={BookOpenIcon}
          gradient="from-amber-900 via-orange-800 to-red-900"
        />
      </div>
      <LibraryManagement />
    </>
  )
}

export default Library
