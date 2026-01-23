import React from 'react'
import ClubCard from '../components/ClubCard'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { UserGroupIcon } from '@heroicons/react/24/outline'

const Clubs = () => {
  const clubs = [
    {
      name: "Adventurers",
      slug: "adventurers",
      color: "text-blue-600",
      borderColor: "border-blue-600",
      image: "/20221227_175624.webp",
      description: "A club for children aged 4–9 that builds faith, character, and family values. Through fun activities, they learn about Jesus and healthy living.",
      members: "Over 2,000 Members",
      buttonColor: "bg-blue-700"
    },
    {
      name: "Pathfinders",
      slug: "pathfinders",
      color: "text-red-600",
      borderColor: "border-red-600",
      image: "/20221227_175934.webp",
      description: "Designed for youth aged 10–15 to grow in faith, service, and adventure. They develop leadership, Bible knowledge, and survival skills.",
      members: "Over 34,000 Members",
      buttonColor: "bg-red-600"
    },
    {
      name: "Ambassadors",
      slug: "ambassadors",
      color: "text-red-800",
      borderColor: "border-red-800",
      image: "/20221230_123722.webp",
      description: "For older teens (16–21) to deepen their spiritual life and leadership.The club empowers them to face real-life challenges with faith.",
      members: "Over 9,000 Members",
      buttonColor: "bg-orange-500"
    },
    {
      name: "Master Guide",
      slug: "master-guide",
      color: "text-blue-900",
      borderColor: "border-blue-900",
      image: "/DSC_0649.webp",
      description: "A leadership and mentorship program for experienced youth and young adults. It prepares them to serve, train, and disciple others in all clubs.",
      members: "Over 50,000 Members",
      buttonColor: "bg-green-600"
    }
  ]

  const structuredClubs = clubs.map((club, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: club.name,
    description: club.description,
    url: `https://rum-ay-website.vercel.app/clubs/${club.slug}`,
  }))

  return (
    <>
      <SEO
        title="Adventist Youth Clubs in Rwanda"
        description="Discover Adventist Youth clubs in Rwanda Union Mission: Adventurers, Pathfinders, Ambassadors, Master Guide, and PCM programs for every age group."
        url="/clubs"
        keywords={[
          'Adventist Youth clubs',
          'Pathfinders Rwanda',
          'Adventurers Rwanda',
          'Master Guide Rwanda',
          'Ambassadors Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Adventist Youth Rwanda Clubs',
          itemListElement: structuredClubs,
        }}
      />
      <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <PageHero 
          title="Explore AY Clubs"
          subtitle="Choose your club and grow in faith, service, and leadership"
          backgroundImage="/20221227_175624.webp"
          icon={UserGroupIcon}
          gradient="from-red-900 via-rose-800 to-pink-900"
        />

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {clubs.map((club, index) => (
            <ClubCard key={index} club={club} />
          ))}
        </div>
      </div>
      </div>
    </>
  )
}

export default Clubs
