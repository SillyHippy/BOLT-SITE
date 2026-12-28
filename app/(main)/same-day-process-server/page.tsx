import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import UnifiedSchema from '@/components/UnifiedSchema';

export const metadata: Metadata = {
    title: 'Same-Day Process Server Oklahoma | Rush Legal Document Delivery',
    description: 'Same-day process serving in Oklahoma. Have legal papers served today for $180. Licensed process servers dispatched within hours. GPS-verified proof of service. Available across all 77 counties.',
    keywords: ['same day process server', 'rush process serving oklahoma', 'same day legal document delivery', 'fast process server tulsa', 'urgent paper serving'],
    authors: [{ name: 'Just Legal Solutions' }],
    creator: 'Just Legal Solutions',
    publisher: 'Just Legal Solutions',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    openGraph: {
        title: 'Same-Day Process Server | Rush Legal Document Delivery in Oklahoma',
        description: 'Papers served TODAY for $180. Licensed Oklahoma process servers dispatched within hours. GPS-verified, court-ready affidavits.',
        type: 'website', locale: 'en_US', url: 'https://justlegalsolutions.org/same-day-process-server', siteName: 'Just Legal Solutions',
        images: [{
            url: 'https://justlegalsolutions.org/image-pack/images/image-091-same-day-process-server-og.webp',
            width: 1200,
            height: 630,
            alt: 'Early morning clock next to sealed legal envelope for same-day Oklahoma process serving',
        }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Same-Day Process Server | Rush Legal Document Delivery in Oklahoma',
        description: 'Papers served TODAY for $180. Licensed Oklahoma process servers dispatched within hours. GPS-verified, court-ready affidavits.',
        images: ['https://justlegalsolutions.org/image-pack/images/image-091-same-day-process-server-og.webp'],
    },
    alternates: { canonical: 'https://justlegalsolutions.org/same-day-process-server' },
    other: {
        'ai-content-type': 'service-page',
        'ai-summary': 'Same-day process serving for $180 across Oklahoma. Papers served within 4-8 hours. Also offers 2-hour emergency for $295, standard for $90, and single attempts from $40. Licensed under 12 O.S. § 158.1.',
        'ai-key-facts': 'Same-day service $180, 4-8 hour delivery, GPS-verified, all 77 Oklahoma counties, licensed process servers, (539) 367-6832.',
    },
};

const faqs = [
    { question: "Can you really serve papers the same day?", answer: "Yes. When you contact us before noon, we can dispatch a licensed process server to attempt service the same day in the Tulsa metro area and most neighboring counties. Same-day rush service costs $180 and includes one priority attempt within 4-8 hours, GPS-verified documentation, an expedited notarized affidavit, and live phone updates throughout the process." },
    { question: "What's the difference between same-day and emergency service?", answer: "Same-day rush ($180) means a service attempt within 4-8 hours, ideal when you have a deadline later this week. 2-hour emergency ($295) means immediate dispatch with a service attempt within 2 hours, necessary when a hearing is tomorrow or a deadline is within 24 hours. Both are legally identical — the only difference is speed of dispatch." },
    { question: "What documents can be served same-day?", answer: "Any legal document that requires service of process: summons, complaints, subpoenas, divorce petitions, eviction notices, restraining orders (permanent, not emergency), custody papers, and more. The document type doesn't affect same-day availability." },
    { question: "What if the person isn't home?", answer: "If the defendant is not present at the service address, we document the attempt with GPS coordinates and timestamps, then coordinate with you on next steps. Options include: a second same-day attempt at a different time or location, scheduling a standard follow-up attempt, or initiating skip tracing if the address appears incorrect." },
    { question: "Is same-day service available on weekends?", answer: "Yes. Oklahoma law places no restriction on what day or time papers can be served. We offer same-day service 7 days a week, including weekends and holidays. Weekend and holiday service may include a surcharge." },
    { question: "How much does same-day process service cost?", answer: "Same-day rush starts at $180. That includes a priority service attempt within 4-8 hours, GPS-verified documentation of every attempt, and an expedited notarized affidavit. Distance and difficulty can move the price, so you get a written quote before any work starts. See the full menu on our pricing page." },
    { question: "When is the $295 2-hour emergency worth it?", answer: "When your deadline is measured in hours, not days. A hearing tomorrow morning, an order about to expire, or a defendant who is about to leave town all justify the upgrade. If your deadline is later this week, same-day at $180 does the same job for $115 less." },
    { question: "What happens if the first same-day attempt fails?", answer: "You still get a documented attempt with GPS coordinates and timestamps. We call you with what the server found, then you choose the next step: another attempt, a stakeout starting at $90 an hour, or skip tracing starting at $50 to confirm the address before trying again." },
];

const howToSteps = [
    {
        name: 'Call or Submit by Noon',
        text: 'Contact us with the document type, service address, and any info about the person. Upload documents via secure portal, email, or arrange office pickup.',
        url: '/contact',
    },
    {
        name: 'Immediate Assignment',
        text: "We assign the licensed process server closest to the service address. You receive a confirmation with the server's estimated arrival window.",
        url: '/process-serving',
    },
    {
        name: 'Service Attempt (4-8 Hours)',
        text: 'The server attempts personal service within 4-8 hours. Every attempt is GPS-verified with exact timestamps. You receive live phone updates.',
        url: '/gps-tracked-process-serving',
    },
    {
        name: 'Affidavit and Filing',
        text: 'Upon success, we prepare an expedited notarized affidavit of service and file it with the court. If documents are received before noon, court filing is included same day.',
        url: '/pricing',
    },
];

export default function SameDayProcessServerPage() {
    return (
        <>
            <div className="min-h-screen bg-white">
                <div className="max-w-6xl mx-auto px-4 py-16">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
                        <ol className="flex items-center space-x-2">
                            <li><Link href="/" className="text-blue-600 hover:underline">Home</Link></li>
                            <li className="text-gray-500">/</li>
                            <li><Link href="/process-serving" className="text-blue-600 hover:underline">Process Serving</Link></li>
                            <li className="text-gray-500">/</li>
                            <li><span className="text-gray-700">Same-Day Process Server</span></li>
                        </ol>
                    </nav>

                    <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden shadow-xl mb-8">
                        <Image
                            src="/image-pack/images/image-012-same-day-process-server-hero.webp"
                            alt="Professional courier vehicle on an Oklahoma highway at sunrise for same-day service"
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 1024px) 100vw, 72rem"
                        />
                    </div>

                    <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Same-Day Process Server in Oklahoma</h1>
                        <p className="text-lg text-gray-800 leading-relaxed">
                            <strong>Need papers served today?</strong> Just Legal Solutions dispatches licensed process servers for same-day rush delivery at <strong>$180</strong>. Your documents are served within <strong>4&ndash;8 hours</strong> with GPS-verified proof and a court-ready affidavit. For even faster delivery, our <Link href="/urgent-process-server" className="text-orange-700 font-bold hover:underline">2-hour emergency service</Link> is available at $295. Call <a href="tel:5393676832" className="text-orange-700 font-bold hover:underline">(539) 367-6832</a> now.
                        </p>
                    </div>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">How Same-Day Service Works</h2>
                        <div className="space-y-6">
                            {howToSteps.map((item, idx) => (
                                <div key={item.name} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">{idx + 1}</div>
                                    <div><h3 className="font-bold text-lg text-gray-900">{item.name}</h3><p className="text-gray-700">{item.text}</p></div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Speed Options Comparison</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full border border-gray-300">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="border border-gray-300 px-4 py-3 text-left">Option</th>
                                        <th className="border border-gray-300 px-4 py-3 text-left">Time</th>
                                        <th className="border border-gray-300 px-4 py-3 text-left">Cost</th>
                                        <th className="border border-gray-300 px-4 py-3 text-left">Best For</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-3 font-semibold">Standard</td>
                                        <td className="border border-gray-300 px-4 py-3">5&ndash;10 business days</td>
                                        <td className="border border-gray-300 px-4 py-3">$90</td>
                                        <td className="border border-gray-300 px-4 py-3">No urgent deadline</td>
                                    </tr>
                                    <tr className="bg-orange-50">
                                        <td className="border border-gray-300 px-4 py-3 font-semibold text-orange-700">Same-Day Rush</td>
                                        <td className="border border-gray-300 px-4 py-3 font-bold text-orange-700">4&ndash;8 hours</td>
                                        <td className="border border-gray-300 px-4 py-3 font-bold text-orange-700">$180</td>
                                        <td className="border border-gray-300 px-4 py-3">Deadline this week</td>
                                    </tr>
                                    <tr className="bg-red-50">
                                        <td className="border border-gray-300 px-4 py-3 font-semibold text-red-700">2-Hour Emergency</td>
                                        <td className="border border-gray-300 px-4 py-3 font-bold text-red-600">2 hours</td>
                                        <td className="border border-gray-300 px-4 py-3 font-bold text-red-600">$295</td>
                                        <td className="border border-gray-300 px-4 py-3">Hearing tomorrow / 24hr deadline</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Same-Day vs. Two-Hour Emergency</h2>
                        <p className="text-gray-700 mb-4">
                            Same-day and the 2-hour emergency are two different jobs. Same-day service starts at $180. A licensed server is dispatched today and attempts service within 4 to 8 hours. It fits deadlines later this week: a hearing in three days, an answer date coming up, papers that must be served before the weekend.
                        </p>
                        <p className="text-gray-700 mb-4">
                            The 2-hour emergency starts at $295. Dispatch is immediate and the attempt happens within 2 hours. It fits the jobs that cannot wait an afternoon: a hearing tomorrow morning, a protective order with a clock on it, a defendant about to leave town. The service itself is identical. Both come with GPS-verified attempts, a notarized affidavit, and live updates. You are paying for where your job lands in the queue.
                        </p>
                        <p className="text-gray-700">
                            If your deadline is measured in days, book same-day. If it is measured in hours, book the <Link href="/urgent-process-server" className="text-orange-700 font-semibold hover:underline">2-hour emergency service</Link>.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">What Is Included in the $180</h2>
                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>A priority service attempt within 4 to 8 hours of dispatch</li>
                            <li>GPS coordinates and timestamps on every attempt</li>
                            <li>Photo documentation where the location allows it</li>
                            <li>An expedited notarized affidavit of service, delivered digitally</li>
                            <li>Live phone updates from the server in the field</li>
                            <li>Documented work even when the defendant is not home. A not-found attempt still gives you evidence the court can use</li>
                        </ul>
                        <p className="text-gray-700 mt-4">
                            Skip tracing starts at $50 if the address turns out to be stale. Filing the proof of service is a $25 add-on when you set it up with your process service before service begins. eFiling is free on request.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">What Same-Day Service Costs</h2>
                        <p className="text-gray-700">
                            Same-day rush starts at $180. For comparison, standard service starts at $90 and runs 5 to 10 business days, rush starts at $130 and runs 1 to 3 business days, and after-hours rush starts at $295 with a 2-hour response. These are starting rates. Distance, difficulty, and timing can move the price, and your written quote names every charge before we start. The full menu is on our <Link href="/pricing" className="text-orange-700 font-semibold hover:underline">pricing page</Link>.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Same-Day Service Area</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg">
                                <h3 className="text-lg font-bold text-orange-900 mb-3">&#x1F7E0; Tulsa Metro (Best Availability)</h3>
                                <p className="text-gray-700">Tulsa, Broken Arrow, Jenks, Bixby, Owasso, Sand Springs, Sapulpa, Glenpool, Catoosa, Collinsville. Mileage included.</p>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                                <h3 className="text-lg font-bold text-blue-900 mb-3">&#x1F535; Extended (Same-Day Available)</h3>
                                <p className="text-gray-700">Bartlesville, Claremore, Wagoner, Pryor, Skiatook, Bristow, and surrounding areas. Travel fee may apply outside Tulsa County.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (<div key={i} className="bg-gray-50 p-5 rounded-lg"><h3 className="font-semibold text-lg mb-2">{faq.question}</h3><p className="text-gray-700">{faq.answer}</p></div>))}
                        </div>
                    </section>

                    <section className="mb-12 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200 p-8 rounded-lg text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Papers Served Today?</h2>
                        <p className="text-lg text-gray-700 mb-6">Call now for same-day dispatch. Papers served within 4&ndash;8 hours for $180.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
                            <a href="tel:5393676832" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg">&#x1F4DE; Call (539) 367-6832</a>
                            <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors">&#x1F4DD; Get Quote</Link>
                        </div>
                    </section>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                        <p className="text-sm text-gray-700">Licensed under <Link href="/oklahoma-process-server-laws" className="text-blue-600 hover:underline font-medium">12 O.S. § 158.1</Link>. Service per <Link href="/oklahoma-process-server-laws" className="text-blue-600 hover:underline font-medium">12 O.S. § 2004</Link>.</p>
                        <p className="text-xs text-gray-500 mt-2">Last updated: December 2026</p>
                    </div>
                </div>
            </div>
            <UnifiedSchema pageType="service" title="Same-Day Process Server Oklahoma" description="Same-day rush process serving for $180. Served within 4-8 hours. GPS-verified." url="https://justlegalsolutions.org/same-day-process-server" image="https://justlegalsolutions.org/image-pack/images/image-091-same-day-process-server-og.webp" keywords={['same day process server', 'rush process serving', 'fast paper serving']} reviewCount={170} services={['Same-Day Rush Service', 'Standard Process Serving', '2-Hour Emergency Service']} breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Process Serving', url: '/process-serving' }, { name: 'Same-Day Process Server', url: '/same-day-process-server' }]} faqItems={faqs} howToSteps={howToSteps} />
        </>
    );
}
