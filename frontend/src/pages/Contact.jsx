import React, { useState } from 'react'
import { PhoneIcon, EnvelopeIcon, GlobeAltIcon, MapPinIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', or null

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      const response = await apiService.submitContactForm(formData)
      
      if (response.success) {
        setSubmitStatus('success')
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting contact form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Contact Adventist Youth Rwanda"
        description="Reach Adventist Youth Rwanda Union Mission for ministry inquiries, youth programs, and event information. Contact us by phone, email, or via the online form."
        url="/contact"
        type="website"
        keywords={[
          'Contact Adventist Youth Rwanda',
          'AY Rwanda contact',
          'Rwanda Union Mission youth ministry contact',
          'Christian youth inquiries Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: 'https://rum-ay-website.vercel.app/contact',
          description:
            'Get in touch with Adventist Youth Rwanda Union Mission for youth ministry information, events, and support.',
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+250788123456',
            contactType: 'Customer Service',
            email: 'info@ayrwandaunion.org',
            areaServed: 'RW',
            availableLanguage: ['English', 'French', 'Kinyarwanda'],
          },
        }}
      />
      <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <PageHero 
          title="Contact Us"
          subtitle="Get in touch with us. We'd love to hear from you and answer any questions you may have."
          backgroundImage="/DSC_0649.webp"
          icon={ChatBubbleLeftRightIcon}
          gradient="from-teal-900 via-cyan-800 to-blue-900"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
            
            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Your message has been sent successfully! We will get back to you soon.
                </div>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Failed to send message. Please try again later.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-blue-900 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-blue-900 transition-colors"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-blue-900 transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-blue-900 transition-colors"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-blue-900 transition-colors resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-900 text-white py-4 rounded font-semibold text-lg hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-12">
            {/* Visit Us */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Visit Us</h2>
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="space-y-4 text-lg">
                  <p className="font-semibold flex items-center"><MapPinIcon className="w-5 h-5 mr-2" /> KN 15 Ave, Kigali, Rwanda</p>
                  <p className="text-gray-600">Our main office is located in the heart of Kigali, easily accessible from all parts of the city.</p>
                </div>
              </div>
            </div>

            {/* Talk to Us */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Talk to Us</h2>
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="space-y-4 text-lg">
                  <p className="font-semibold flex items-center"><PhoneIcon className="w-5 h-5 mr-2" /> +250 788 842 405</p>
                  <p className="font-semibold flex items-center"><EnvelopeIcon className="w-5 h-5 mr-2" /> info@ayrwandaunion.org</p>
                  <p className="font-semibold flex items-center"><GlobeAltIcon className="w-5 h-5 mr-2" /> www.ayrwandaunion.org</p>
                  <p className="text-gray-600">We're available Monday to Friday, 8:00 AM to 5:00 PM (CAT)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default Contact
