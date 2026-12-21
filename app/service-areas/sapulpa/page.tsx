import { Metadata } from 'next';
import Link from 'next/link';
import { Phone, FileText, MapPin, DollarSign, AlertCircle, Calendar, Users, Building } from 'lucide-react';
import UnifiedSchema from '@/components/UnifiedSchema';
import GoogleMapsEmbed from '@/components/ui/google-maps-embed';

export const metadata: Metadata = {
  title: 'Process Server Sapulpa, OK | Licensed Creek County Legal Service',
  description: 'Licensed process server in Sapulpa, Oklahoma. Creek County seat on historic Route 66. GPS-tracked, court-ready document service. Call (539) 367-6832.',
  keywords: 'process server Sapulpa OK, serve papers Sapulpa Oklahoma, legal document service Sapulpa, subpoena service Sapulpa, Sapulpa process server, Creek County courthouse',
  authors: [{ name: 'Just Legal Solutions', url: 'https://justlegalsolutions.org' }],
  robots: { index: true, follow: true },
  openGraph: {
    images: [{
      url: 'https://justlegalsolutions.org/image-pack/images/image-032-service-areas-card.webp',
      width: 1200,
      height: 630,
      alt: 'Oklahoma process server service area — local legal document delivery',
    }],
    title: 'Process Server Sapulpa, OK | Licensed Creek County Legal Service',
    description: 'Licensed process server in Sapulpa, Oklahoma. Creek County seat on historic Route 66 with GPS-tracked, court-ready document service. Call (539) 367-6832.',
    url: 'https://justlegalsolutions.org/service-areas/sapulpa',
    siteName: 'Just Legal Solutions',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Process Server Sapulpa, OK | Licensed Creek County Legal Service',
    description: 'Licensed process server in Sapulpa, Oklahoma. Creek County seat on historic Route 66. GPS-tracked, court-ready document service. Call (539) 367-6832.',
    images: ['https://justlegalsolutions.org/image-pack/images/image-032-service-areas-card.webp'],
  },
  alternates: {
    canonical: 'https://justlegalsolutions.org/service-areas/sapulpa',
  },
};

const pageFAQs: { question: string; answer: string }[] = [
  { question: 'Where do I file cases for Sapulpa residents?', answer: 'All district-court civil, family, and felony cases for Sapulpa residents file at the Creek County Courthouse at 222 E Dewey Ave in downtown Sapulpa. Municipal cases are handled at Sapulpa Municipal Court at 425 E Dewey Ave.' },
  { question: 'Do you serve at the Creek County Courthouse?', answer: 'Yes. We regularly serve legal documents at the Creek County Courthouse (222 E Dewey Ave). We coordinate with the Clerk\'s office and courthouse security for professional service.' },
  { question: 'How do you handle serving in historic downtown Sapulpa?', answer: 'Sapulpa\'s downtown along Dewey Avenue features historic Route 66 architecture, the Creek County Courthouse, and municipal offices. We time service visits during business hours and are familiar with local parking and access.' },
  { question: 'Is same-day process service available in Sapulpa?', answer: 'Yes. Our same-day service covers Sapulpa and all surrounding Creek County areas. Call before noon for best scheduling. We can reach most Sapulpa addresses within 30-40 minutes from our base.' },
  { question: 'Do you notarize affidavits of service?', answer: 'Yes. Every completed service includes a signed, notarized Affidavit of Service prepared to Oklahoma Statutes §12-2004 standards, ready for filing at Creek County Courthouse.' },
];

const employers: { name: string; address: string; industry: string; notes: string }[] = [
  { name: 'Creek County Courthouse', address: '222 E Dewey Ave, Sapulpa, OK 74066', industry: 'Government', notes: 'Creek County seat. District court filings and legal proceedings. Historic building on Route 66 in downtown Sapulpa.' },
  { name: 'Sapulpa Public Schools', address: '630 S Mission St, Sapulpa, OK 74066', industry: 'Education', notes: 'District administration building. Serves at administration and individual school campuses throughout Sapulpa.' },
  { name: 'City of Sapulpa', address: '425 E Dewey Ave, Sapulpa, OK 74066', industry: 'Government', notes: 'City administration and municipal services. Downtown location near the courthouse.' },
  { name: 'Sapulpa Municipal Court', address: '425 E Dewey Ave, Sapulpa, OK 74066', industry: 'Government', notes: 'Municipal citations and local ordinance violations. Located within City Hall.' },
  { name: 'Walmart Sapulpa', address: '1002 W Taft St, Sapulpa, OK 74066', industry: 'Retail', notes: 'Major retail employer. High-traffic location at Taft Street.' },
  { name: 'Hillcrest Hospital South', address: '8801 S 101st E Ave, Tulsa, OK 74133', industry: 'Healthcare', notes: 'Regional medical facility near Sapulpa border. 24-hour facility. HIPAA-compliant service protocols.' },
  { name: 'Berryhill Public Schools', address: '3128 S 63rd West Ave, Tulsa, OK 74107', industry: 'Education', notes: 'School district serving the Berryhill area near Sapulpa. Multiple campuses.' },
  { name: 'Tulsa Tech - Sapulpa Campus', address: '3444 S 101st E Ave, Tulsa, OK 74146', industry: 'Education', notes: 'Career and technical education campus. Adult education and workforce training programs.' },
  { name: 'Oklahoma Lingerie', address: '725 S Main St, Sapulpa, OK 74066', industry: 'Retail', notes: 'Local retail business in downtown Sapulpa. Historic Main Street location.' },
  { name: 'Paragon Industries', address: '2011 S Towne Dr, Sapulpa, OK 74066', industry: 'Manufacturing', notes: 'Kiln and furnace manufacturer. Industrial facility with office and production areas.' },
  { name: 'Minnetonka Lumber', address: '1216 S Hickory St, Sapulpa, OK 74066', industry: 'Manufacturing', notes: 'Lumber and building materials supplier. Industrial area south of downtown.' },
];

export default function SapulpaProcessServerPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <nav className="text-sm mb-6 text-blue-200" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-white font-medium">Sapulpa</span>
          </nav>
          <div className="inline-block bg-yellow-400 text-blue-900 px-4 py-1 rounded-full text-sm font-bold mb-5 uppercase tracking-wide">
            Licensed Professional
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
            Process Server<br className="hidden md:block" /> Sapulpa, Oklahoma
          </h1>
          <div className="flex flex-wrap gap-4 mb-4 text-blue-200 text-sm">
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> Population: 21,929</span>
            <span>🚗 90 min from OKC</span>
            <span>🚗 20 min from Tulsa</span>
          </div>
          <p className="text-lg text-blue-100 mb-4 italic">Historic Creek County seat on Route 66, home of the "Creek County Courthouse."</p>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl leading-relaxed">
            Licensed process server in Sapulpa, Oklahoma. From the historic downtown courthouse district 
            to modern industrial parks, we serve legal documents across all of Creek County with GPS-tracked, 
            notarized, court-ready affidavits. Call (539) 367-6832.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:5393676832" className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-4 px-8 rounded-xl text-center transition-all shadow-xl text-lg flex items-center justify-center gap-2">
              <Phone className="h-5 w-5" /> Call (539) 367-6832
            </a>
            <Link href="/contact" className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold py-4 px-8 rounded-xl text-center transition-all flex items-center justify-center gap-2">
              <FileText className="h-5 w-5" /> Get a Free Quote
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-blue-200 text-sm">
            <span>✓ Standard Service</span>
            <span>✓ Rush Service</span>
            <span>✓ Same-Day Service</span>
            <span>✓ GPS-tracked every attempt</span>
            <span>✓ Notarized affidavit included</span>
            <Link href="/pricing" className="underline underline-offset-2 hover:text-white transition-colors">View Current Pricing →</Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 max-w-5xl py-12 space-y-10">

        {/* Courthouse Info */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-slate-700 to-slate-800 text-white">
            <h2 className="text-2xl font-bold mb-1">Courthouse & Filing Information</h2>
            <p className="text-slate-300">Sapulpa, Oklahoma — Creek County</p>
          </div>
          <div className="p-8 space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <p className="font-semibold text-lg text-gray-900">Creek County Courthouse</p>
              <p className="text-gray-700">222 E Dewey Ave, Sapulpa, OK 74066</p>
              <p className="text-gray-600 text-sm mt-1">📞 (918) 224-4710</p>
              <p className="text-gray-500 text-xs mt-1">🕐 Mon-Fri 8:00 AM - 4:30 PM</p>
              <p className="text-gray-600 text-sm mt-3">All district court cases for Sapulpa and Creek County residents file here. Historic Route 66 location.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <p className="font-semibold text-lg text-gray-900">Sapulpa Municipal Court</p>
              <p className="text-gray-700">425 E Dewey Ave, Sapulpa, OK 74066</p>
              <p className="text-gray-600 text-sm mt-1">📞 (918) 248-0031</p>
              <p className="text-gray-500 text-xs mt-1">🕐 Mon-Fri 8:00 AM - 5:00 PM</p>
              <p className="text-gray-600 text-sm mt-3">Municipal citations and local ordinance violations. Located in City Hall.</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
              <p className="font-semibold text-orange-800">Local Service Notes</p>
              <p className="text-orange-700 text-sm">The Creek County Courthouse is a historic building on Route 66. Downtown Sapulpa features historic architecture and can have limited parking during business hours. Industrial areas are concentrated south and east of downtown.</p>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <h2 className="text-2xl font-bold mb-1">Where We Serve Papers in Sapulpa</h2>
            <p className="text-indigo-100">Local coverage across Creek County</p>
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">Downtown Sapulpa / Courthouse District</h3>
              <p className="text-gray-700 text-sm">Historic Route 66 district centered on Dewey Avenue. Features the Creek County Courthouse (222 E Dewey), City Hall (425 E Dewey), and historic downtown businesses. Metered and street parking available.</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">North Sapulpa / Walmart Area</h3>
              <p className="text-gray-700 text-sm">Commercial corridor along Taft Street featuring Walmart (1002 W Taft St) and other retail. Major employment area with high traffic throughout the day.</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">South Sapulpa / Industrial</h3>
              <p className="text-gray-700 text-sm">Industrial and manufacturing area including Paragon Industries (2011 S Towne Dr) and Minnetonka Lumber (1216 S Hickory St). Employee shift changes require timing.</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">East Sapulpa / Schools</h3>
              <p className="text-gray-700 text-sm">Educational corridor including Sapulpa Public Schools administration (630 S Mission St), Tulsa Tech Sapulpa Campus area, and residential neighborhoods. High traffic during school hours.</p>
            </div>
          </div>
        </section>

        {/* Major Employers */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
            <h2 className="text-2xl font-bold mb-1">Major Employers & Workplace Service</h2>
            <p className="text-emerald-100">Serving businesses and employees throughout Sapulpa and Creek County</p>
          </div>
          <div className="p-8 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-gray-800 font-semibold">
                <tr>
                  <th className="px-4 py-3 text-left">Employer</th>
                  <th className="px-4 py-3 text-left">Address</th>
                  <th className="px-4 py-3 text-left">Industry</th>
                  <th className="px-4 py-3 text-left">Service Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {employers.map((emp, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="px-4 py-3 font-medium">{emp.name}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.address}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.industry}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Internal Links to Nearby Areas */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
            <h2 className="text-2xl font-bold mb-1">Nearby Service Areas</h2>
            <p className="text-purple-100">We also serve these surrounding communities</p>
          </div>
          <div className="p-8 grid md:grid-cols-3 gap-4">
            <Link href="/tulsa-process-server" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Tulsa →</h3>
              <p className="text-gray-600 text-sm mt-1">15 miles east. Tulsa County seat and major metro center.</p>
            </Link>
            <Link href="/service-areas/kiefer" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Kiefer →</h3>
              <p className="text-gray-600 text-sm mt-1">8 miles east. Small Creek County town on Highway 75.</p>
            </Link>
            <Link href="/service-areas/glenpool" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Glenpool →</h3>
              <p className="text-gray-600 text-sm mt-1">10 miles east. Our base location with fastest response times.</p>
            </Link>
            <Link href="/service-areas/kellyville" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Kellyville →</h3>
              <p className="text-gray-600 text-sm mt-1">15 miles west. Small Route 66 town in Creek County.</p>
            </Link>
            <Link href="/service-areas/mounds" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Mounds →</h3>
              <p className="text-gray-600 text-sm mt-1">12 miles southeast. Small Creek County community.</p>
            </Link>
            <Link href="/service-areas/bristow" className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
              <h3 className="font-semibold text-blue-700">Bristow →</h3>
              <p className="text-gray-600 text-sm mt-1">25 miles west. Historic Route 66 town in Creek County.</p>
            </Link>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-blue-700 to-blue-800 text-white">
            <h2 className="text-2xl font-bold mb-1 flex items-center gap-2"><DollarSign className="h-6 w-6" /> Pricing for Sapulpa</h2>
            <p className="text-blue-100">Starting rates — distance charges quoted upfront in Creek County</p>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-5 text-center border border-gray-200">
                <p className="font-bold text-gray-900 text-lg mb-1">Standard Service</p>
                <p className="text-sm text-gray-600">2–3 business days</p>
                <p className="text-xs text-gray-400 mt-2">3 attempts · GPS affidavit · Photo docs</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">
                <p className="font-bold text-gray-900 text-lg mb-1">Rush Service</p>
                <p className="text-sm text-gray-600">Next business day</p>
                <p className="text-xs text-gray-400 mt-2">Priority scheduling · All features</p>
              </div>
              <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">
                <p className="font-bold text-gray-900 text-lg mb-1">Same-Day Service</p>
                <p className="text-sm text-gray-600">Call before noon</p>
                <p className="text-xs text-gray-400 mt-2">Immediate deployment · Sapulpa coverage</p>
              </div>
            </div>
            <div className="text-center">
              <Link href="/pricing" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow">
                <DollarSign className="h-4 w-4" /> View Current Rates & Full Pricing
              </Link>
              <p className="text-xs text-gray-500 mt-3">All rates are starting rates — distance charges quoted upfront in Creek County.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
            <h2 className="text-2xl font-bold mb-1">Sapulpa Process Serving FAQ</h2>
            <p className="text-teal-100">Local questions answered</p>
          </div>
          <div className="p-8 space-y-6">
            {pageFAQs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <h3 className="font-semibold text-lg text-gray-800 mb-2">Q: {faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency CTA */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl shadow-lg">
          <div className="p-8 text-center">
            <AlertCircle className="h-14 w-14 mx-auto mb-5 text-red-200" />
            <h2 className="text-3xl font-bold mb-3">Emergency Process Service in Sapulpa?</h2>
            <p className="text-xl mb-6 text-red-100">Available 24/7 for urgent legal document service</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:5393676832" className="bg-white text-red-600 hover:bg-red-50 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">
                <Phone className="h-5 w-5" /> Emergency: (539) 367-6832
              </a>
              <Link href="/contact" className="bg-red-800 hover:bg-red-900 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
                <Calendar className="h-5 w-5" /> Schedule Service
              </Link>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <h2 className="text-2xl font-bold mb-1 flex items-center gap-2"><MapPin className="h-6 w-6" /> Sapulpa Service Area Map</h2>
            <p className="text-blue-100">GPS-verified coverage throughout Creek County</p>
          </div>
          <div className="p-8">
            <GoogleMapsEmbed
              countyName="Creek County"
              cityName="Sapulpa"
              state="Oklahoma"
              title="Sapulpa Process Server Service Area"
            />
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-800 text-white rounded-2xl shadow-lg">
          <div className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-3">Ready to Serve Papers in Sapulpa?</h2>
            <p className="text-xl mb-6 text-blue-100">GPS-tracked, notarized, court-ready — in the Creek County seat on Route 66.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:5393676832" className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">
                <Phone className="h-5 w-5" /> Call (539) 367-6832
              </a>
              <Link href="/contact" className="bg-blue-900 hover:bg-blue-950 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
                <FileText className="h-5 w-5" /> Get Free Quote
              </Link>
            </div>
          </div>
        </section>

        <div className="text-center py-4">
          <Link href="/service-areas" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
            ← Browse All Service Areas
          </Link>
        </div>

      </div>

      <UnifiedSchema
        pageType="location"
        url="https://justlegalsolutions.org/service-areas/sapulpa"
        title="Process Server Sapulpa, OK | Licensed Creek County Legal Service"
        description="Licensed process server in Sapulpa, Oklahoma. GPS-tracked and court-ready. Call (539) 367-6832."
        faqItems={pageFAQs.slice(0, 4)}
        aggregateRating={{ ratingValue: 4.9, reviewCount: 170 }}
        breadcrumbItems={[
          { name: 'Home', item: 'https://justlegalsolutions.org' },
          { name: 'Service Areas', item: 'https://justlegalsolutions.org/service-areas' },
          { name: 'Sapulpa', item: 'https://justlegalsolutions.org/service-areas/sapulpa' },
        ]}
      />
    </div>
  );
}
