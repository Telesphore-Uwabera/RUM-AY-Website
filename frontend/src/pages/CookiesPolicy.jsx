import React from 'react'
import { DocumentTextIcon } from '@heroicons/react/24/solid'
import SEO from '../components/SEO'

const CookiesPolicy = () => {
  return (
    <>
      <SEO
        title="Cookies Policy - Adventist Youth Rwanda"
        description="Cookies Policy for the Adventist Youth Rwanda Union Mission website."
        url="/cookies-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
          {/* Header */}
          <div className="flex items-center mb-8">
            <DocumentTextIcon className="w-10 h-10 text-blue-900 mr-4" />
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Cookies Policy</h1>
          </div>
          
          <div className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">1. What Are Cookies</h2>
              <p className="leading-relaxed">
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information.
              </p>
              <p className="leading-relaxed mt-3">
                Cookies set by the website owner (in this case, Adventist Youth Rwanda Union Mission) are called "first-party cookies." Cookies set by parties other than the website owner are called "third-party cookies." Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., advertising, interactive content, and analytics).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">2. How We Use Cookies</h2>
              <p className="leading-relaxed mb-3">We use first-party and third-party cookies for several reasons:</p>
              
              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Essential Cookies</h3>
              <p className="leading-relaxed mb-3">
                These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in, or filling in forms.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Authentication cookies to keep you logged in</li>
                <li>Security cookies to protect against fraudulent login</li>
                <li>Session cookies to remember your preferences</li>
              </ul>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Performance and Analytics Cookies</h3>
              <p className="leading-relaxed mb-3">
                These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular and see how visitors move around the site.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Google Analytics cookies to understand how visitors interact with our website</li>
                <li>Performance monitoring cookies to track page load times</li>
              </ul>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Functionality Cookies</h3>
              <p className="leading-relaxed mb-3">
                These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Language preference cookies</li>
                <li>User interface customization cookies</li>
                <li>Social media integration cookies</li>
              </ul>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Targeting/Advertising Cookies</h3>
              <p className="leading-relaxed">
                These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store directly personal information but are based on uniquely identifying your browser and internet device.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">3. Types of Cookies We Use</h2>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Session Cookies</h3>
                <p className="text-gray-700">
                  These are temporary cookies that are deleted when you close your browser. They help us remember your actions during a browsing session.
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Persistent Cookies</h3>
                <p className="text-gray-700">
                  These cookies remain on your device for a set period or until you delete them. They help us remember your preferences and improve your experience on future visits.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">4. Third-Party Cookies</h2>
              <p className="leading-relaxed mb-3">
                In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the service, deliver advertisements on and through the service, and so on. These third-party cookies include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Google Analytics:</strong> Used to analyze website traffic and user behavior</li>
                <li><strong>Social Media Platforms:</strong> Used for social media integration and sharing features</li>
                <li><strong>Payment Processors:</strong> Used to securely process online transactions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">5. How to Control Cookies</h2>
              <p className="leading-relaxed mb-3">
                You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager. The Cookie Consent Manager allows you to select which categories of cookies you accept or reject.
              </p>
              
              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Browser Controls</h3>
              <p className="leading-relaxed mb-3">
                Most web browsers allow you to control cookies through their settings preferences. However, limiting cookies may impact your experience using our website. Here's how to manage cookies in popular browsers:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                <li><strong>Edge:</strong> Settings → Privacy, search, and services → Cookies and site permissions</li>
              </ul>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Opt-Out Links</h3>
              <p className="leading-relaxed">
                You can opt out of certain third-party cookies by visiting:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline">Google Analytics Opt-out</a></li>
                <li>Network Advertising Initiative: <a href="http://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline">NAI Opt-out</a></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">6. Do Not Track Signals</h2>
              <p className="leading-relaxed">
                Some browsers include a "Do Not Track" (DNT) feature that signals to websites you visit that you do not want to have your online activity tracked. Currently, there is no standard for how DNT signals should be interpreted, so we do not respond to DNT signals or other mechanisms that provide the ability to opt out of the collection of information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">7. Updates to This Policy</h2>
              <p className="leading-relaxed">
                We may update this Cookies Policy from time to time to reflect changes in technology, legislation, our operations, or for other operational, legal, or regulatory reasons. Please revisit this Cookies Policy regularly to stay informed about our use of cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">8. Contact Us</h2>
              <p className="leading-relaxed mb-3">
                If you have any questions about our use of cookies or other technologies, please contact us at:
              </p>
              <div className="bg-blue-50 p-4 rounded-lg mt-4">
                <p className="font-semibold text-blue-900">Adventist Youth Rwanda Union Mission</p>
                <p className="text-gray-700">Email: info@ayrwandaunion.org</p>
                <p className="text-gray-700">Phone: +250 788 842 405</p>
                <p className="text-gray-700">Address: KN 15 Ave, Kigali, Rwanda</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

export default CookiesPolicy
