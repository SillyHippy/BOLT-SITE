"use client";

import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200" id="contact" aria-label="Contact information and service request form">
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-6">
        {/* Experience Trust Badge */}
        <div className="text-center mb-6">
          <div className="inline-block rounded-full bg-gradient-to-r from-blue-100 to-emerald-100 text-blue-900 font-semibold px-6 py-2 shadow-sm border border-blue-200">
            🏆 50+ Years&apos; Combined Experience • Oklahoma&apos;s Trusted Legal Document Experts
          </div>
        </div>
        
        <h2 className="text-3xl font-bold mb-4 tracking-tight text-slate-900">Get In Touch</h2>
        <p className="text-gray-600 mb-2">
          For any inquiries, please reach out via phone, text, or email. We&apos;re here to assist you.
        </p>
        <p className="text-blue-700 font-medium mb-6">
          For Courier Services or other business solutions, please call or text for urgent matters. For non-time-sensitive inquiries, feel free to email.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <Link
            href="/contact#serve-request-form"
            className="ui-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Serve Request Form
          </Link>

          <a
            href="https://g.page/r/Cb81H1j9UTYxEBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-amber-700 hover:shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Leave a Google Review
          </a>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {/* Email Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Email Us</h3>
            <p className="text-gray-600">
              You can reach us at{" "}
              <Link
                href="/contact"
                className="text-blue-600 hover:text-blue-800"
              >
                info@JustLegalSolutions.org
              </Link>
              . We respond promptly to all inquiries.
            </p>
          </div>

          {/* Call Us Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Call or Text Us</h3>
            <p className="text-gray-600">
              Contact us anytime Call or Text at{" "}
              <a
                href="tel:5393676832"
                className="text-blue-600 hover:text-blue-800"
              >
                (539) 367-6832
              </a>
              . We&apos;re here and ready to assist you with all your needs.
            </p>
          </div>

          {/* Payments Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Payments</h3>
            <p className="text-gray-600">
              At this time, we accept{" "}
              <a
                href="https://just-legal-solutions.myhelcim.com/hosted/?token=0fd078f392944cc6c4184f"
                className="text-blue-600 hover:text-blue-800"
              >
                electronic payments
              </a>
              , cash, checks, or money orders. Payments should be made payable
              to Just Legal Solutions and mailed to: 564 E 138th Pl, Glenpool, OK
              74033. Past-due invoices are subject to our{' '}
              <Link href="/pricing#policies" className="text-blue-600 hover:text-blue-800 underline">
                Payment & Late Fee Policy
              </Link>. Existing customers can access the{' '}
              <a
                href="https://just-legal-solutions.helcim.app/dashboard/main"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800"
              >
                Customer Portal
              </a>.
            </p>
          </div>
        </div>

        {/* Trust & Credentials Section */}
        <div className="ui-surface-card mt-12 pt-8 p-6 border-gray-200">
          <h3 className="text-2xl font-bold text-center mb-6">Trust & Credentials</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4 justify-items-center items-center max-w-5xl mx-auto">
            <div className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center rounded-xl bg-white ring-1 ring-slate-100 p-2">
              <Image 
                src="/badges/same-day-service-available-badge.svg" 
                alt="Same day service available badge" 
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                title="Same Day Service Available"
              />
            </div>
            <div className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center rounded-xl bg-white ring-1 ring-slate-100 p-2">
              <Image 
                src="/badges/99-9-percent-success-rate-badge.svg" 
                alt="99.9% success rate badge" 
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                title="99.9% Success Rate"
              />
            </div>
            <div className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center rounded-xl bg-white ring-1 ring-slate-100 p-2">
              <Image 
                src="/badges/5-star-google-rating-badge.svg" 
                alt="5 star Google rating badge" 
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                title="5 Star Google Rating"
              />
            </div>
            <div className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center rounded-xl bg-white ring-1 ring-slate-100 p-2">
              <Image 
                src="/badges/24-7-emergency-service-badge.svg" 
                alt="24/7 emergency service badge" 
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                title="24/7 Emergency Service"
              />
            </div>
            {/* NAPPS Member Logo */}
            <a
              href="https://www.napps.org/member-info.aspx?id=14801"
              target="_blank"
              rel="noopener noreferrer"
              className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center bg-white rounded-xl p-2 ring-1 ring-slate-100 hover:shadow-lg transition-shadow duration-200"
              title="Proud Member of NAPPS - National Association of Professional Process Servers"
            >
              <Image
                src="/badges/napps-member.png"
                alt="NAPPS member logo"
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                priority={false}
              />
            </a>
            {/* Chamber of Commerce member badge */}
            <a
              href="https://www.chamberofcommerce.com/business-directory/oklahoma/glenpool/local-medical-services/2033827532-just-legal-solutions?source=memberwebsite"
              target="_blank"
              rel="noopener noreferrer"
              className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center bg-white rounded-xl p-2 ring-1 ring-slate-100 hover:shadow-lg transition-shadow duration-200"
              title="Just Legal Solutions — Chamber of Commerce business directory listing"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- external badge URL; avoids remotePatterns for coc.codes */}
              <img
                src="https://coc.codes/images/badge/2033827532"
                alt="Chamber of Commerce verified business badge"
                width={112}
                height={112}
                className="max-h-full w-auto max-w-full object-contain hover:scale-105 transition-transform duration-200"
                loading="lazy"
                decoding="async"
              />
            </a>
            {/* NPSN Directory Listing */}
            <a
              href="https://nationalprocessservernetwork.com/directory/just-legal-solutions-2/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center bg-white rounded-xl p-2 ring-1 ring-slate-100 hover:shadow-lg transition-shadow duration-200"
              title="Listed on NPSN - National Process Server Network"
            >
              <Image
                src="/NPSN-logo.webp"
                alt="NPSN directory listing badge"
                width={112}
                height={112}
                className="object-contain hover:scale-105 transition-transform duration-200"
                priority={false}
              />
            </a>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Links Section - left side */}
            <div className="order-1 md:order-1 w-full md:w-auto text-center md:text-left">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Services Column */}
                <div className="flex flex-col gap-2">
                  <h4 className="font-bold text-gray-800 text-sm mb-1">Core Services</h4>
                  <Link href="/process-serving" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Process Serving
                  </Link>
                  <Link href="/tulsa-process-server" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Tulsa Process Server
                  </Link>
                  <Link href="/mobile-notary" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Mobile Notary
                  </Link>
                  <Link href="/notary" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Notary Services
                  </Link>
                  <Link href="/skip-tracing" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Skip Tracing
                  </Link>
                  <Link href="/courier-services" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Courier Services
                  </Link>
                  <Link href="/attorney-services" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Attorney Services
                  </Link>
                  <Link href="/resources" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Resources
                  </Link>
                  <Link href="/service-areas" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Service Areas
                  </Link>
                  <Link href="/counties" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Counties
                  </Link>
                  <Link href="/blog" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Blog
                  </Link>
                  <Link href="/pricing" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Pricing
                  </Link>
                  <Link href="/guides" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Guides
                  </Link>
                  <Link href="/contact" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Contact
                  </Link>
                  <Link href="/about/joseph-iannazzi" className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm">
                    Meet Joseph Iannazzi
                  </Link>
                </div>
                {/* Quick Links Column */}
                <div className="flex flex-col gap-2">
                  <h4 className="font-bold text-gray-800 text-sm mb-1">Quick Links</h4>
                  <a
                    href="/sitemap"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Sitemap
                  </a>
                  <Link
                    href="/videos"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Video Hub
                  </Link>
                  <Link
                    href="/service-checker"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Service Eligibility Checker
                  </Link>
                  <Link
                    href="/reviews/google"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Google Review Hub
                  </Link>
                  <Link
                    href="/privacy-policy"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms-of-service"
                    className="text-blue-600 hover:text-blue-800 underline font-semibold text-sm"
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
            {/* Disclaimer - center */}
            <div className="text-center order-2 md:order-2 w-full md:w-auto space-y-1">
              <p className="text-sm font-semibold text-gray-600">🏠 Locally Owned in Tulsa County • Serving all 77 Oklahoma counties</p>
              <p className="text-sm text-gray-500">Just Legal Solutions is not a law firm and does not provide legal advice. For legal guidance, consult a licensed attorney.</p>
            </div>
            {/* Social Media Links - right side */}
            <div className="flex space-x-3 order-3 md:order-3">
              <a
                href="https://www.facebook.com/people/Just-Legal-Solutions/61574881736527/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2 text-gray-600 ring-1 ring-slate-200 transition-colors hover:text-blue-600 hover:ring-blue-200"
                aria-label="Facebook (opens in new tab)"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/justlegalsolutionsok/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2 text-gray-600 ring-1 ring-slate-200 transition-colors hover:text-blue-600 hover:ring-blue-200"
                aria-label="LinkedIn (opens in new tab)"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/just_legal_solutions/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2 text-gray-600 ring-1 ring-slate-200 transition-colors hover:text-pink-600 hover:ring-pink-200"
                aria-label="Instagram (opens in new tab)"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5z"/>
                  <path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5z"/>
                  <circle cx="17.25" cy="6.75" r="1.25"/>
                </svg>
              </a>
              <a
                href="https://www.google.com/maps/place/Just+Legal+Solutions/@35.3090496,-98.7167134,7z/data=!3m1!4b1!4m6!3m5!1s0x2d3a1c9aca7b5281:0x313651fd581f35bf!8m2!3d35.3090496!4d-98.7167134!16s%2Fg%2F11x0psycvf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-2 text-gray-600 ring-1 ring-slate-200 transition-colors hover:text-blue-600 hover:ring-blue-200"
                aria-label="Google My Business (opens in new tab)"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </a>
              <Link
                href="/reviews"
                className="rounded-full bg-white p-2 text-gray-600 ring-1 ring-slate-200 transition-colors hover:text-blue-600 hover:ring-blue-200"
                aria-label="Verified client reviews"
                title="Verified client reviews from phone, text, email, and survey channels"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Default export for compatibility
export default Footer;
