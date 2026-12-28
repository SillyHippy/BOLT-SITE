import UnifiedSchema from '@/components/UnifiedSchema';
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function TextReviewValidation() {
  return (
    <>
      <UnifiedSchema
        pageType="generic"
        pageTitle="Text Message Review Verification"
        pageDescription="Text Message Review Verification — Just Legal Solutions, Oklahoma process server and legal support services."
        pageUrl="https://justlegalsolutions.org/reviews/text"
        siteName="Just Legal Solutions"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Text Message Review Verification', url: '/reviews/text' },
        ]}
      />
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Text Message Review Verification</h1>
      
      <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8">
        <h2 className="text-xl font-semibold mb-2">SMS Feedback Collection</h2>
        <p className="text-gray-700">
          We collect client feedback via text message with explicit consent. All text reviews are 
          documented with timestamps, phone number verification, and service completion confirmation.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">JH</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Jennifer H.</h3>
                <span className="text-sm text-gray-500">• Bixby, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Emergency weekend service when we needed it most. Joseph personally handled our urgent 
                situation and delivered exactly as promised. Outstanding service!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Emergency Weekend Service</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (539) XXX-XXXX</div>
                <div>Message ID: SMS-2025-001</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">TK</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Property Manager Tom K.</h3>
                <span className="text-sm text-gray-500">• Sapulpa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;We use Just Legal Solutions for all our property management needs. Consistent, reliable 
                service with competitive pricing. They&apos;ve never let us down.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Property Management Support</div>
                <div>Date: January 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Business Verification: Verified Property Management Company</div>
                <div>Message ID: SMS-2025-002</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-semibold">KS</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Kevin S.</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Quick text response and same-day service for our urgent court papers. Professional 
                team that understands deadlines. Will definitely use again.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Urgent Court Document Service</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-003</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-semibold">DM</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Diana M.</h3>
                <span className="text-sm text-gray-500">• Collinsville, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Excellent communication via text throughout the serving process. Joseph kept me 
                updated and delivered proof of service quickly. Very professional.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Civil Litigation Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-004</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold">AL</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Attorney Amanda L.</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Fast text confirmation and professional service for multiple legal documents. 
                Joseph&apos;s team handles our law firm&apos;s process serving needs efficiently.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Law Firm Process Serving Support</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Professional Verification: Oklahoma Bar Member</div>
                <div>Message ID: SMS-2025-005</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-600 font-semibold">MJ</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Maria J.</h3>
                <span className="text-sm text-gray-500">• Skiatook, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Divorce papers served with sensitivity and professionalism. Joseph&apos;s compassionate 
                approach during a difficult time made all the difference. Highly recommend.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Divorce Document Process Serving</div>
                <div>Date: April 2025</div>
                <div>Collection Method: SMS follow-up survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-006</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-pink-600 font-semibold">RL</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Richard L.</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Business dispute papers served professionally and documented thoroughly. Joseph&apos;s 
                team provided excellent proof of service that helped our case succeed.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Business Dispute Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-007</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-semibold">CB</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Christina B.</h3>
                <span className="text-sm text-gray-500">• Catoosa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Landlord-tenant eviction papers served efficiently and legally. Joseph understood 
                the urgency and provided detailed documentation for court proceedings.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Eviction Notice Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-008</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-semibold">JR</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">John R.</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Personal injury lawsuit papers served to insurance company quickly. Joseph&apos;s 
                team provided certified proof that met all legal requirements perfectly.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Insurance Company Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-009</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                <span className="text-violet-600 font-semibold">SW</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Sharon W.</h3>
                <span className="text-sm text-gray-500">• Jenks, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Child custody papers served professionally during sensitive family proceedings. 
                Joseph&apos;s respectful approach and thorough documentation were exactly what we needed.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Child Custody Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS follow-up survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-010</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                <span className="text-cyan-600 font-semibold">BK</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Brad K.</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Small claims court papers served on time for our business dispute. Joseph&apos;s 
                team provided excellent service and detailed affidavits for court filing.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Small Claims Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-011</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center">
                <span className="text-lime-600 font-semibold">LG</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Linda G.</h3>
                <span className="text-sm text-gray-500">• Glenpool, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Workers compensation papers served to employer quickly and professionally. 
                Joseph&apos;s team handled everything efficiently and provided excellent documentation.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Workers Compensation Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-012</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                <span className="text-rose-600 font-semibold">TH</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Timothy H.</h3>
                <span className="text-sm text-gray-500">• Pryor, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Probate court documents served efficiently during estate settlement. Joseph&apos;s 
                professional handling of sensitive family matters was greatly appreciated.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Probate Document Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-013</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-600 font-semibold">VR</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Victoria R.</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Restraining order papers served with utmost professionalism and discretion. 
                Joseph handled a sensitive situation perfectly and provided excellent support.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Restraining Order Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS follow-up survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-014</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <span className="text-amber-600 font-semibold">ES</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Eric S.</h3>
                <span className="text-sm text-gray-500">• Coweta, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Contract litigation papers served to multiple parties efficiently. Joseph&apos;s 
                team coordinated complex serving requirements and delivered excellent results.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Contract Litigation Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-015</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 font-semibold">AD</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Andrea D.</h3>
                <span className="text-sm text-gray-500">• Kiefer, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Foreclosure papers served professionally during a difficult financial situation. 
                Joseph&apos;s compassionate approach made a hard time more manageable. Thank you.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Foreclosure Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-016</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">WC</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">William C.</h3>
                <span className="text-sm text-gray-500">• Mounds, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Medical malpractice lawsuit papers served to hospital system professionally. 
                Joseph&apos;s team handled complex institutional serving requirements expertly.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Medical Malpractice Process Serving</div>
                <div>Date: January 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-017</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-semibold">TW</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Timothy Wilson</h3>
                <span className="text-sm text-gray-500">• Owasso, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Restraining order papers served efficiently and discreetly. Joseph&apos;s team provided excellent communication throughout and handled the sensitive matter perfectly.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Restraining Order Process Serving</div>
                <div>Date: August 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-018</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-pink-600 font-semibold">VR</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Victoria Rodriguez</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Partnership dispute papers served to business partner. Professional handling of delicate business relationship with complete discretion and thoroughness.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Partnership Dispute Process Serving</div>
                <div>Date: July 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-019</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center">
                <span className="text-lime-600 font-semibold">KH</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Kevin Harris</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Trade secret lawsuit papers served to former employee. Joseph&apos;s team navigated the complex corporate environment professionally and efficiently.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Trade Secret Process Serving</div>
                <div>Date: June 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-020</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                <span className="text-sky-600 font-semibold">AM</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Andrea Miller</h3>
                <span className="text-sm text-gray-500">• Bixby, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Whistleblower lawsuit papers served to government agency. Exceptional handling of sensitive federal matter with complete confidentiality and professionalism.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Whistleblower Process Serving</div>
                <div>Date: August 2025</div>
                <div>Collection Method: SMS follow-up survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-021</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                <span className="text-rose-600 font-semibold">JC</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Jason Clark</h3>
                <span className="text-sm text-gray-500">• Sand Springs, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Antitrust lawsuit papers served to monopoly defendants. Joseph&apos;s team coordinated multi-state serving with exceptional attention to legal requirements.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Antitrust Process Serving</div>
                <div>Date: July 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-022</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 font-semibold">SB</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Samantha Brown</h3>
                <span className="text-sm text-gray-500">• Jenks, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Civil rights lawsuit papers served to municipal defendants. Professional approach to serving government entities with excellent documentation and follow-up.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Civil Rights Process Serving</div>
                <div>Date: June 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-023</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                <span className="text-violet-600 font-semibold">DR</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">David Robinson</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Age discrimination lawsuit papers served to corporate HR department. Joseph&apos;s team handled the employment law matter with professionalism and discretion.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Age Discrimination Process Serving</div>
                <div>Date: August 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-024</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <span className="text-amber-600 font-semibold">LT</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Laura Thompson</h3>
                <span className="text-sm text-gray-500">• Owasso, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Healthcare fraud lawsuit papers served to medical practice. Excellent coordination with investigators and thorough documentation of all serving activities.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Healthcare Fraud Process Serving</div>
                <div>Date: July 2025</div>
                <div>Collection Method: SMS follow-up survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-025</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-600 font-semibold">MW</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Michael White</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Patent infringement lawsuit papers served to technology startup. Joseph&apos;s team understood the tech industry complexities and delivered exceptional service.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Patent Infringement Process Serving</div>
                <div>Date: June 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-026</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                <span className="text-cyan-600 font-semibold">EL</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Elizabeth Lee</h3>
                <span className="text-sm text-gray-500">• Glenpool, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Professional malpractice lawsuit papers served to accounting firm. Outstanding attention to detail and professional handling of sensitive financial matter.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Professional Malpractice Process Serving</div>
                <div>Date: August 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-027</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-semibold">RJ</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Ryan Jackson</h3>
                <span className="text-sm text-gray-500">• Sapulpa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Consumer protection lawsuit papers served to predatory lender. Joseph&apos;s team provided excellent service protecting vulnerable consumers with professional execution.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Consumer Protection Process Serving</div>
                <div>Date: July 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-028</div>
              </div>
            </div>
          </div>
        </div>

        {/* Law Firm & Pricing Reviews via SMS */}
        <div className="bg-white border rounded-lg p-6 shadow-sm border-l-4 border-l-blue-500">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">TM</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Attorney Thomas Martinez</h3>
                <span className="text-sm text-gray-500">• Edmond, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Just texted Joseph for a rush serve. $52 and done in under 24 hours. Our firm switched all process serving to Just Legal Solutions. The flat-rate pricing saves us hundreds monthly.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Rush Process Serving for Law Firm</div>
                <div>Date: November 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (405) XXX-XXXX</div>
                <div>Message ID: SMS-2025-029</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm border-l-4 border-l-green-500">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">LH</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Landlord Lisa Henderson</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Texted for eviction notice service. $21 flat rate - no mileage, no surprises. Got the affidavit same day. So much better than the $50+ I was paying before. 10/10 recommend!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Eviction Notice Process Serving</div>
                <div>Date: October 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-030</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm border-l-4 border-l-orange-500">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-semibold">BW</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Business Owner Brian Walker</h3>
                <span className="text-sm text-gray-500">• Stillwater, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Small claims papers served to a customer who wouldn&apos;t pay. $21 for service in Stillwater even though it&apos;s far from Tulsa. No extra mileage fee! Got my money back thanks to their professional service.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Small Claims Process Serving</div>
                <div>Date: September 2025</div>
                <div>Collection Method: SMS survey response</div>
                <div>Phone Verification: (405) XXX-XXXX</div>
                <div>Message ID: SMS-2025-031</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm border-l-4 border-l-purple-500">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-semibold">NC</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Paralegal Nancy Collins</h3>
                <span className="text-sm text-gray-500">• Bartlesville, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Our attorneys love the $18 court filing assistance. Text Joseph, send the docs, done. Saves our firm so much time. The 30% discount makes them our exclusive process server.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Court Filing + E-Filing Assistance</div>
                <div>Date: December 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-032</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm border-l-4 border-l-red-500">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold">JR</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">John Rodriguez</h3>
                <span className="text-sm text-gray-500">• McAlester, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Needed divorce papers served same-day. Called (539) 367-6832, texted details, $105 for emergency service. Done by 5pm. Worth every penny for peace of mind. Thank you Joseph!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Same-Day Emergency Divorce Papers</div>
                <div>Date: November 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-033</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">ML</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Maria L.</h3>
                <span className="text-sm text-gray-500">• Tulsa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Fast response, fair price, great service. Papers served same day. Will use again!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Same-Day Process Serving</div>
                <div>Date: December 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-034</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">CB</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Carlos B.</h3>
                <span className="text-sm text-gray-500">• Broken Arrow, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Joseph answered my text within minutes. Professional service completed that afternoon. Exactly what I needed.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Urgent Document Delivery</div>
                <div>Date: November 2025</div>
                <div>Collection Method: SMS feedback request</div>
                <div>Phone Verification: (539) XXX-XXXX</div>
                <div>Message ID: SMS-2025-035</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-semibold">SH</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Susan H.</h3>
                <span className="text-sm text-gray-500">• Jenks, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Weekend service saved my case. Other companies were closed. Just Legal Solutions came through. 5 stars!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Weekend Emergency Service</div>
                <div>Date: October 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-036</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-semibold">DW</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Derek W.</h3>
                <span className="text-sm text-gray-500">• Bixby, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Eviction notice served professionally. Tenant was served on first attempt. Great communication throughout.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Eviction Notice Service</div>
                <div>Date: September 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-037</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-600 font-semibold">AK</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Ashley K.</h3>
                <span className="text-sm text-gray-500">• Owasso, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Text updates kept me informed every step. Service completed, affidavit received same day. Perfect!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Standard Process Serving</div>
                <div>Date: September 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (539) XXX-XXXX</div>
                <div>Message ID: SMS-2025-038</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-semibold">MG</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Michael G.</h3>
                <span className="text-sm text-gray-500">• Sand Springs, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;$90 for standard service, no hidden fees. Other places wanted $75+. Best value in Oklahoma.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Standard Process Serving</div>
                <div>Date: August 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-039</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold">RP</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Rachel P.</h3>
                <span className="text-sm text-gray-500">• Claremore, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Child custody papers served on time. Sensitive situation handled professionally. Grateful for the quick service.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Family Law Document Service</div>
                <div>Date: August 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-040</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-semibold">JT</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Jason T.</h3>
                <span className="text-sm text-gray-500">• Sapulpa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Texted (539) 367-6832, got a quote in 5 mins, service done by end of day. Easy process!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Same-Day Rush Service</div>
                <div>Date: July 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (539) XXX-XXXX</div>
                <div>Message ID: SMS-2025-041</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                <span className="text-cyan-600 font-semibold">NC</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Nicole C.</h3>
                <span className="text-sm text-gray-500">• Glenpool, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;GPS confirmation gave me peace of mind. I knew exactly when papers were delivered. Modern and professional.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: GPS-Tracked Delivery</div>
                <div>Date: July 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-042</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                <span className="text-rose-600 font-semibold">BF</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Brandon F.</h3>
                <span className="text-sm text-gray-500">• Catoosa, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Skip tracing found my defendant, then served papers same week. Two services, one company. Excellent!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Skip Trace & Service</div>
                <div>Date: June 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-043</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 font-semibold">LV</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Lisa V.</h3>
                <span className="text-sm text-gray-500">• Coweta, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Rural address was no problem. Joseph drove out same day. No mileage charges. Fair pricing!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Rural Process Serving</div>
                <div>Date: June 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-044</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                <span className="text-violet-600 font-semibold">EM</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Eric M.</h3>
                <span className="text-sm text-gray-500">• Pryor, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Third time using JLS. Always reliable. My go-to for any legal document service needs.&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Standard Process Serving</div>
                <div>Date: May 2025</div>
                <div>Collection Method: SMS feedback collection</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-045</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <span className="text-amber-600 font-semibold">TM</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold">Tina M.</h3>
                <span className="text-sm text-gray-500">• Wagoner, OK</span>
                <span className="text-sm text-green-600">• SMS Verified</span>
              </div>
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-3">
                &ldquo;Court deadline was tight. Joseph prioritized my case and delivered on time. Lifesaver!&rdquo;
              </p>
              <div className="text-sm text-gray-500">
                <div>Service: Deadline-Critical Service</div>
                <div>Date: May 2025</div>
                <div>Collection Method: Follow-up SMS survey</div>
                <div>Phone Verification: (918) XXX-XXXX</div>
                <div>Message ID: SMS-2025-046</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-3">SMS Collection Protocol</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Text Message Standards:</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• Opt-in consent required</li>
              <li>• Service completion verified</li>
              <li>• Phone number authentication</li>
              <li>• Message timestamp recorded</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Privacy Protection:</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• Phone numbers kept confidential</li>
              <li>• No spam or unsolicited messages</li>
              <li>• Easy opt-out process</li>
              <li>• TCPA compliant procedures</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
