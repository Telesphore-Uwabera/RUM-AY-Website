import React from 'react'
import { ShieldCheckIcon } from '@heroicons/react/24/solid'
import SEO from '../components/SEO'

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy - Adventist Youth Rwanda"
        description="Privacy Policy for the Adventist Youth Rwanda Union Mission website."
        url="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
          {/* Header */}
          <div className="flex items-center mb-8">
            <ShieldCheckIcon className="w-10 h-10 text-blue-900 mr-4" />
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Privacy Policy</h1>
          </div>
          
          <div className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                Adventist Youth Rwanda Union Mission ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">2. Information We Collect</h2>
              <p className="leading-relaxed mb-3">We may collect information about you in a variety of ways. The information we may collect on the site includes:</p>
              
              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Personal Data</h3>
              <p className="leading-relaxed mb-3">
                Personally identifiable information, such as your name, email address, phone number, and demographic information that you voluntarily give to us when you register with the site or when you choose to participate in various activities related to the site, such as:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Registering for events</li>
                <li>Subscribing to newsletters</li>
                <li>Contacting us through forms</li>
                <li>Participating in surveys or contests</li>
              </ul>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Derivative Data</h3>
              <p className="leading-relaxed">
                Information our servers automatically collect when you access the site, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the site.
              </p>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Financial Data</h3>
              <p className="leading-relaxed">
                Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you make purchases or donations through the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">3. Use of Your Information</h2>
              <p className="leading-relaxed mb-3">Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the site to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Create and manage your account</li>
                <li>Process your transactions and send you related information</li>
                <li>Email you regarding your account or order</li>
                <li>Fulfill and manage purchases, orders, payments, and other transactions</li>
                <li>Generate a personal profile about you to make future visits more personalized</li>
                <li>Increase the efficiency and operation of the site</li>
                <li>Monitor and analyze usage and trends to improve your experience</li>
                <li>Notify you of updates to the site</li>
                <li>Perform other business activities as needed</li>
                <li>Request feedback and contact you about your use of the site</li>
                <li>Resolve disputes and troubleshoot problems</li>
                <li>Respond to product and customer service requests</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">4. Disclosure of Your Information</h2>
              <p className="leading-relaxed mb-3">We may share information we have collected about you in certain situations. Your information may be disclosed as follows:</p>
              
              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">By Law or to Protect Rights</h3>
              <p className="leading-relaxed mb-3">
                If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
              </p>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Third-Party Service Providers</h3>
              <p className="leading-relaxed mb-3">
                We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, customer service, and marketing assistance.
              </p>

              <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-4">Business Transfers</h3>
              <p className="leading-relaxed">
                We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">5. Security of Your Information</h2>
              <p className="leading-relaxed">
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">6. Policy for Children</h2>
              <p className="leading-relaxed">
                We do not knowingly solicit information from or market to children under the age of 13. If we learn that we have collected personal information from a child under age 13 without verification of parental consent, we will delete that information as quickly as possible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">7. Your Rights</h2>
              <p className="leading-relaxed mb-3">Depending on your location, you may have the following rights regarding your personal information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The right to access – You have the right to request copies of your personal data</li>
                <li>The right to rectification – You have the right to request that we correct any information you believe is inaccurate</li>
                <li>The right to erasure – You have the right to request that we erase your personal data, under certain conditions</li>
                <li>The right to restrict processing – You have the right to request that we restrict the processing of your personal data</li>
                <li>The right to object to processing – You have the right to object to our processing of your personal data</li>
                <li>The right to data portability – You have the right to request that we transfer the data that we have collected to another organization</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">8. Changes to This Privacy Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy from time to time in order to reflect changes to our practices or for other operational, legal, or regulatory reasons. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">9. Contact Us</h2>
              <p className="leading-relaxed mb-3">
                If you have questions or comments about this Privacy Policy, please contact us at:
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

export default PrivacyPolicy
