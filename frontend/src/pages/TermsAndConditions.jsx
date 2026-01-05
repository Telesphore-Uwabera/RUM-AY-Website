import React from 'react'
import { DocumentTextIcon } from '@heroicons/react/24/solid'
import SEO from '../components/SEO'

const TermsAndConditions = () => {
  return (
    <>
      <SEO
        title="Terms and Conditions - Adventist Youth Rwanda"
        description="Terms and Conditions for using the Adventist Youth Rwanda Union Mission website."
        url="/terms-and-conditions"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
          {/* Header */}
          <div className="flex items-center mb-8">
            <DocumentTextIcon className="w-10 h-10 text-blue-900 mr-4" />
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Terms and Conditions</h1>
          </div>
          
          <div className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">1. Acceptance of Terms</h2>
              <p className="leading-relaxed">
                By accessing and using the Adventist Youth Rwanda Union Mission website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">2. Use License</h2>
              <p className="leading-relaxed mb-3">
                Permission is granted to temporarily access the materials on Adventist Youth Rwanda Union Mission's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">3. User Accounts</h2>
              <p className="leading-relaxed mb-3">
                When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.
              </p>
              <p className="leading-relaxed">
                You agree not to disclose your password to any third party and to take sole responsibility for any activities or actions under your account, whether or not you have authorized such activities or actions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">4. Content</h2>
              <p className="leading-relaxed mb-3">
                Our website allows you to post, link, store, share and otherwise make available certain information, text, graphics, or other material. You are responsible for the content that you post on or through the service, including its legality, reliability, and appropriateness.
              </p>
              <p className="leading-relaxed">
                By posting content on or through the service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such content on and through the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">5. Prohibited Uses</h2>
              <p className="leading-relaxed mb-3">You may not use our website:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>In any way that violates any applicable national or international law or regulation</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material without our prior written consent</li>
                <li>To impersonate or attempt to impersonate the company, a company employee, another user, or any other person or entity</li>
                <li>In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful</li>
                <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the website</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">6. Intellectual Property</h2>
              <p className="leading-relaxed">
                The website and its original content, features, and functionality are and will remain the exclusive property of Adventist Youth Rwanda Union Mission and its licensors. The website is protected by copyright, trademark, and other laws. Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">7. Disclaimer</h2>
              <p className="leading-relaxed">
                The materials on Adventist Youth Rwanda Union Mission's website are provided on an 'as is' basis. Adventist Youth Rwanda Union Mission makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">8. Limitations</h2>
              <p className="leading-relaxed">
                In no event shall Adventist Youth Rwanda Union Mission or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Adventist Youth Rwanda Union Mission's website, even if Adventist Youth Rwanda Union Mission or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">9. Revisions</h2>
              <p className="leading-relaxed">
                Adventist Youth Rwanda Union Mission may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">10. Contact Information</h2>
              <p className="leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us at:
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

export default TermsAndConditions
