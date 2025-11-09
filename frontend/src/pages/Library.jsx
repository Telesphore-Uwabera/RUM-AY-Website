import React from 'react'
import LibraryManagement from '../components/LibraryManagement'
import SEO from '../components/SEO'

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
      <LibraryManagement />
    </>
  )
}

export default Library
