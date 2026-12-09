
import Link from 'next/link';
import type { Metadata } from 'next';
import { ShieldCheck, Scale, CheckCircle, Info, Award, AlertTriangle } from 'lucide-react';
import HssMethodologySection from '@/components/HssMethodology';

export const metadata: Metadata = {
  title: 'About Us — Stern & Fair Sustainability Ratings',
  description:
    'How Hummlan works: our stern but fair HSS rating methodology, EU Taxonomy and CSRD alignment, and why we fight greenwashing.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <section className="mb-16 text-center">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our "Stern & Fair" Standards</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              In a world of greenwashing, Hummlan.com provides clarity. Our rating system isn't based on brand marketing—it's based on the backbone of EU Taxonomy and CSRD.
            </p>
          </section>

          <section className="mb-16 bg-white border rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-6 h-6 text-brand" />
              <h2 className="text-2xl font-bold text-gray-900">Framework Backbone</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              For full transparency, we publish the two frameworks that power our rating logic.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/eu-taxonomy" className="border rounded-xl p-5 hover:border-brand transition-colors bg-gray-50">
                <p className="text-xs font-bold uppercase tracking-widest text-brand mb-2">Guide</p>
                <h3 className="font-bold text-gray-900 mb-2">EU Taxonomy Explained</h3>
                <p className="text-sm text-gray-600">What sustainability means and how we map it into HSS criteria.</p>
              </Link>
              <Link href="/csrd" className="border rounded-xl p-5 hover:border-brand transition-colors bg-gray-50">
                <p className="text-xs font-bold uppercase tracking-widest text-brand mb-2">Guide</p>
                <h3 className="font-bold text-gray-900 mb-2">CSRD Explained</h3>
                <p className="text-sm text-gray-600">How disclosure quality affects what we can verify for a rating.</p>
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <div className="p-3 bg-red-50 rounded-xl w-fit mb-6">
                <ShieldCheck className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why we are "Stern"</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Third-Party Audits First:</strong> Full points only for third-party audited certification. Self-reported claims earn partial credit at most.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>No Credit for Intent:</strong> If a brand can't prove it, we don't assume it. "Working towards" isn't the same as "Doing".</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>DNSH Enforcement:</strong> We apply the "Do No Significant Harm" principle. Excellence in one area doesn't excuse failure in another.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <div className="p-3 bg-blue-50 rounded-xl w-fit mb-6">
                <Scale className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why we are "Fair"</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span><strong>Context Matters:</strong> We recognize industry constraints. Sustainable dairy has different challenges than organic cotton.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span><strong>Transparent Logic:</strong> Every score breakdown is public. We show exactly why a brand was docked points.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span><span><strong>Open for Appeals:</strong> Brands can submit new third-party evidence at any time to improve their score.</span></span>
                </li>
              </ul>
            </div>
          </div>

          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Why "Hummlan"?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl border shadow-sm hover:border-brand transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-brand-light rounded-lg">
                    <span className="text-2xl">🐝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Masters of "Buzz Pollination"</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Bumblebees vibrate at a specific frequency to dislodge hidden pollen other bees can't reach. Just as they go deeper, Hummlan’s "stern and fair" rating system cuts through greenwashing to uncover what a brand's sustainability record actually is.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border shadow-sm hover:border-brand transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-brand-light rounded-lg">
                    <span className="text-2xl">🐝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Keystone Pollinators</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  As a keystone species, bumblebees support entire ecosystems. We follow the EU Taxonomy to look at systemic, holistic impact—ensuring the brands we rate protect the very foundation of our planet's biodiversity.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border shadow-sm hover:border-brand transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-brand-light rounded-lg">
                    <span className="text-2xl">🐝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Resilience in Harsh Climates</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Bumblebees thrive in harsh conditions where others cannot. Genuine sustainability isn't a fair-weather commitment; our ratings remain strict and unyielding, weathering the harsh reality of climate accountability.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border shadow-sm hover:border-brand transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-brand-light rounded-lg">
                    <span className="text-2xl">🐝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Hyper-Efficient Foragers</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Highly selective and efficient, bumblebees visit up to 30 flowers per minute. Hummlan mirrors this by filtering out greenwashed claims, doing the rigorous foraging so you get only high-integrity, evidence-backed ratings.
                </p>
              </div>
            </div>
          </section>

          <HssMethodologySection />

          <div className="bg-brand-light border border-brand-light rounded-2xl p-8 flex gap-6 items-start">
            <AlertTriangle className="w-8 h-8 text-brand shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-brand-dark mb-2">No Products. No Affiliate Pressure. No Greenwashing.</h3>
              <p className="text-brand-dark leading-relaxed">
                Hummlan does not sell products and earns nothing from recommending brands — our ratings are
                independent. A brand cannot pay for a better score, and we never earn a commission from a
                rating. That is what &ldquo;stern but fair&rdquo; means to us.
              </p>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
