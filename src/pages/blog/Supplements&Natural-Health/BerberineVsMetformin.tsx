import React, { useEffect, useState } from 'react';
import { submitLeadMagnet, triggerDownload } from '@/api/leadMagnet';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Zap,
  ArrowRight,
  Mail,
  Download,
  ShieldCheck,
  Tag,
  Microscope
} from 'lucide-react';
import { SEO } from "@/components/seo/SEO";
import type { BlogArticleMeta } from "@/data/types";
import { useSiloLinks } from '@/utils/siloLinker';
import { FAQSection } from '@/components/FAQSection';
import { berberineFAQs } from '@/data/faqs';

const berberineImage = '/images/blog/berberine-vs-metformin-comparison.webp';

interface CitationProps {
  authors: string;
  year: number;
  title: string;
  journal: string;
  url: string;
}

const BerberineVsMetformin: React.FC = () => {
  // ==================== LEAD MAGNET STATE ====================
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // ==================== SILO LINKING ====================
  const siloLinks = useSiloLinks('berberine-vs-metformin');
  
  const schemaMarkup = React.useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'Berberine vs Metformin: What the Evidence Shows',
    description: 'Complete comparison of Berberine vs Metformin for blood sugar control. Clinical evidence, safety, dosing, and efficacy.',
    datePublished: '2026-02-15',
    dateModified: '2026-12-23',
    author: {
      '@type': 'Organization',
      name: 'ThriveHealth Editorial Team',
      url: 'https://thrivehealth360.org'
    },
    publisher: {
      '@type': 'Organization',
      name: 'ThriveHealth',
      logo: {
        '@type': 'ImageObject',
        url: 'https://thrivehealth360.org/images/logo.png'
      }
    },
    // reviewedBy removed: there is no real "Medical Advisory Board" — that
    // was a fabricated claim, the same category of problem fixed sitewide
    // in SEO.tsx. Do not re-add this field unless a real, named reviewer
    // exists (see SEO.tsx's reviewedByName/factCheckedBy pattern instead).
    // lastReviewed removed with it: that date was the claimed review date,
    // not a content date — datePublished/dateModified carry the real dates.
    mainEntity: {
      '@type': 'MedicalCondition',
      name: 'Prediabetes',
      associatedAnatomy: 'Pancreas',
      code: {
        '@type': 'MedicalCode',
        codeValue: 'R73.03',
        codingSystem: 'ICD-10'
      }
    }
  }), []);

  // ==================== LEAD MAGNET HANDLER ====================
  const handleLeadMagnet = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const form = e.currentTarget; // Captured before await
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();

    try {
      // Start the file immediately; lead capture and email delivery are best-effort.
      triggerDownload('7-day-blood-sugar-reset.pdf');

      const { subscribed, emailed } = await submitLeadMagnet({
        email,
        name,
        resourceName: '7-Day Blood Sugar Reset Guide',
        source: 'blog-berberine-vs-metformin',
      });

      if (subscribed || emailed) {
        setMessage({
          type: 'success',
          text: emailed
            ? 'Check your email, and your guide is downloading now.'
            : 'Your guide is downloading now.',
        });
        form.reset();
      } else {
        setMessage({ type: 'error', text: 'Your guide downloaded, but we could not save your email. Please try again.' });
      }
    } catch (error) {
      console.error('Lead magnet submission failed:', error);
      setMessage({ type: 'error', text: 'Your guide downloaded, but we could not save your email. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const citations: CitationProps[] = [
    {
      authors: 'Xie et al.',
      year: 2022,
      title: 'Glucose-lowering effect of berberine on type 2 diabetes: A systematic review and meta-analysis',
      journal: 'Frontiers in Pharmacology',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36467075/'
    },
    {
      authors: 'Guo et al.',
      year: 2021,
      title: 'The Effect of Berberine on Metabolic Profiles in Type 2 Diabetic Patients: A Systematic Review and Meta-Analysis of Randomized Controlled Trials',
      journal: 'Oxidative Medicine and Cellular Longevity',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34956436/'
    },
    {
      authors: 'Yin et al.',
      year: 2008,
      title: 'Efficacy of berberine in patients with type 2 diabetes mellitus',
      journal: 'Metabolism',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18442638/'
    },
    {
      authors: 'Panigrahi and Mohanty',
      year: 2023,
      title: 'Efficacy and safety of HIMABERB® Berberine on glycemic control in patients with prediabetes: double-blind, placebo-controlled, and randomized pilot trial',
      journal: 'BMC Endocrine Disorders',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37679692/'
    },
    {
      authors: 'Guo et al.',
      year: 2012,
      title: 'Repeated administration of berberine inhibits cytochromes P450 in humans',
      journal: 'European Journal of Clinical Pharmacology',
      url: 'https://pubmed.ncbi.nlm.nih.gov/21870106/'
    },
    {
      authors: 'National Center for Complementary and Integrative Health (NIH)',
      year: 2026,
      title: 'Berberine and Weight Loss: What You Need To Know',
      journal: 'NCCIH, page viewed December 2026',
      url: 'https://www.nccih.nih.gov/health/berberine-and-weight-loss-what-you-need-to-know'
    },
    {
      authors: 'Knowler et al.',
      year: 2002,
      title: 'Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin',
      journal: 'New England Journal of Medicine',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11832527/'
    },
    {
      authors: 'Aroda et al.',
      year: 2016,
      title: 'Long-term Metformin Use and Vitamin B12 Deficiency in the Diabetes Prevention Program Outcomes Study',
      journal: 'Journal of Clinical Endocrinology and Metabolism',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26900641/'
    },
    {
      authors: 'MedlinePlus (US National Library of Medicine)',
      year: 2026,
      title: 'Metformin: drug information',
      journal: 'MedlinePlus, page viewed December 2026',
      url: 'https://medlineplus.gov/druginfo/meds/a696005.html'
    },
    {
      authors: 'Baska et al.',
      year: 2021,
      title: 'Berberine in the Treatment of Diabetes Mellitus: A Review',
      journal: 'Endocrine, Metabolic & Immune Disorders - Drug Targets',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33092516/'
    },
    {
      authors: 'Mansour et al.',
      year: 2025,
      title: 'The efficacy and safety of berberine in combination with cinnamon supplementation in patients with type 2 diabetes: a randomized clinical trial',
      journal: 'European Journal of Nutrition',
      url: 'https://pubmed.ncbi.nlm.nih.gov/39998703/'
    }
  ];

  return (
    <>
      <SEO
        title="Berberine vs Metformin: What the Evidence Shows"
        description="What trials show about berberine and metformin for blood sugar: size of the effect, side effects, drug interactions, and who should avoid berberine."
        keywords="berberine, metformin, blood sugar control, AMPK activation, insulin resistance"
        image={berberineImage}
        url="/blog/berberine-vs-metformin"
        schema={schemaMarkup}
      />

      <div className="min-h-screen bg-white">
        <div className="bg-gray-50 border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Link to="/blog" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
            </Link>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-6 py-16">
          
          {/* Header */}
          <header className="mb-12 pb-8 border-b-2 border-gray-200">
            <span className="inline-block px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full mb-4">
              Supplements
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Berberine vs Metformin:
              <span className="text-emerald-700"> What the Evidence Shows</span>
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
              <span>ThriveHealth Team</span>
              <span>•</span>
              <span>10 min read</span>
              <span>•</span>
              <span>Last updated: December 23, 2026</span>
            </div>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <div>
                  <h2 className="font-bold text-amber-900 mb-2">⚠️ Medical Disclaimer</h2>
                  <p className="text-sm text-amber-800">
                    This article is for educational purposes only and is not intended to diagnose, treat, cure, or prevent any disease. 
                    <strong> Do not stop or change any medications without consulting your healthcare provider.</strong>{' '}
                    If you are taking metformin or other diabetes medications, berberine may interact with them and lower blood sugar further, 
                    requiring medication adjustment. Always consult a qualified healthcare professional before starting any supplement.
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Hero Image */}
          <figure className="mb-12">
            <img 
              src={berberineImage}
              alt="Yellow berberine capsules beside barberries on the left, white metformin tablets on the right"
              className="w-full rounded-xl shadow-lg"
            />
            <figcaption className="text-center text-sm text-gray-600 mt-4">
              Berberine (left) is sold as a supplement. Metformin (right) is a prescription medicine.
            </figcaption>
          </figure>

          {/* Table of Contents */}
          <nav className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-12">
            <h2 className="font-bold text-blue-900 mb-4">Quick Navigation</h2>
            <ul className="space-y-2 text-sm text-blue-800">
              <li><a href="#how-they-work" className="hover:underline">↓ How They Work</a></li>
              <li><a href="#efficacy" className="hover:underline">↓ Efficacy Comparison</a></li>
              <li><a href="#side-effects" className="hover:underline">↓ Side Effects & Safety</a></li>
              <li><a href="#dosing" className="hover:underline">↓ Doses Used in Studies</a></li>
              <li><a href="#verdict" className="hover:underline">↓ The Verdict</a></li>
            </ul>
          </nav>

          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              If you've been diagnosed with prediabetes or type 2 diabetes, your doctor probably offered metformin—the most prescribed diabetes medication in the world. 
              But many people ask: <strong>"Is there a natural alternative?"</strong>
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              <strong>Berberine</strong>, a compound found in plants such as barberry and goldenseal, is the supplement people ask about most. 
              It lowers blood sugar in trials, but the evidence behind it is much smaller and weaker than the evidence behind metformin, and it can interact with common medicines [1, 5].
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              This guide sets out what the studies found, where the gaps are, and which safety questions to take to your doctor or pharmacist.
            </p>
          </section>

          {/* Section 1: How They Work */}
          <section id="how-they-work" className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How Berberine and Metformin Work</h2>
            
            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-r-lg mb-8">
              <h3 className="text-2xl font-bold text-emerald-900 mb-4">Metformin's Mechanism</h3>
              <p className="text-emerald-800 mb-4">
                Metformin reduces glucose production in the liver and improves insulin sensitivity in muscle cells. 
                It activates <strong>AMPK</strong> (an enzyme that regulates cellular energy), which signals your body to use glucose more efficiently.
              </p>
              <ul className="space-y-2 text-emerald-800">
                <li>✓ <strong>Decreases hepatic glucose output</strong> – Your liver produces less glucose</li>
                <li>✓ <strong>Improves insulin sensitivity</strong> – Your cells respond better to insulin signals</li>
                <li>✓ <strong>Slows intestinal glucose absorption</strong> – Less glucose enters your bloodstream</li>
                <li>✓ <strong>Large, long trials</strong> – In the Diabetes Prevention Program, metformin cut new cases of type 2 diabetes by 31% over about 3 years [7]</li>
              </ul>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Berberine's Mechanism</h3>
              <p className="text-blue-800 mb-4">
                In laboratory and animal research, berberine also activates <strong>AMPK</strong>, and it appears to affect gut bacteria and how sugar is absorbed [10]. 
                That does not make it the same as metformin.
              </p>
              <ul className="space-y-2 text-blue-800">
                <li>✓ <strong>Activates AMPK</strong> – One of the pathways metformin also acts on</li>
                <li>✓ <strong>May change gut bacteria</strong> – Studied, but what it means for people is unclear</li>
                <li>✓ <strong>May improve insulin signaling</strong> – Seen in cell and animal studies</li>
                <li>✓ <strong>Anti‑inflammatory effects</strong> – Suggested by early research</li>
                <li>✓ <strong>Natural source</strong> – Derived from plants (Chinese barberry, goldenseal)</li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>In short:</strong> the two share some biology, but a shared pathway is not proof of equal results. That needs trials that compare them directly, and those are few and small.
            </p>
          </section>

          {/* Section 2: Efficacy Comparison */}
          <section id="efficacy" className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How Much Do They Lower Blood Sugar?</h2>
            
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="border-2 border-gray-400 p-3 text-left font-bold">Metric</th>
                    <th className="border-2 border-gray-400 p-3 text-left font-bold">Metformin</th>
                    <th className="border-2 border-gray-400 p-3 text-left font-bold">Berberine</th>
                   </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3"><strong>HbA1c in type 2 diabetes</strong></td>
                    <td className="border border-gray-300 p-3">Similar to berberine in the one small head-to-head trial below</td>
                    <td className="border border-gray-300 p-3">About 0.6 to 0.7 points lower on average [1, 2]</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3"><strong>Fasting glucose in type 2 diabetes</strong></td>
                    <td className="border border-gray-300 p-3">Similar to berberine in the same trial</td>
                    <td className="border border-gray-300 p-3">About 0.8 to 0.9 mmol/L (15 mg/dL) lower on average [1, 2]</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3"><strong>Direct comparison</strong></td>
                    <td className="border border-gray-300 p-3">36 adults split between the two for 3 months: similar blood sugar lowering [3]</td>
                    <td className="border border-gray-300 p-3">Same trial [3]</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3"><strong>Prediabetes</strong></td>
                    <td className="border border-gray-300 p-3">31% fewer people developed type 2 diabetes in a trial of 3,234 adults [7]</td>
                    <td className="border border-gray-300 p-3">One 12-week pilot trial of 34 people: lower glucose markers [4]. No trial shows it prevents diabetes.</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3"><strong>Status</strong></td>
                    <td className="border border-gray-300 p-3">Prescription medicine, checked for quality and dose</td>
                    <td className="border border-gray-300 p-3">Supplement. Not approved by the FDA to treat any disease, and quality varies by brand.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
              <h4 className="font-bold text-purple-900 mb-3">📊 What the Research Shows</h4>
              <p className="text-purple-800 mb-3">
                <strong>Metformin</strong> has far stronger evidence, including long trials that measured who went on to develop diabetes [7].
              </p>
              <p className="text-purple-800">
                <strong>Berberine</strong> lowered blood sugar across dozens of trials, but most were short, small and carried out in Asia, and 
                products and doses differed [1, 6]. That is promising. It is not proof that berberine can stand in for metformin.
              </p>
            </div>
          </section>

          {/* Section 3: Side Effects & Safety */}
          <section id="side-effects" className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Side Effects & Safety Profile</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6">
                <h4 className="text-xl font-bold text-yellow-900 mb-4">⚠️ Metformin Side Effects</h4>
                <ul className="space-y-3 text-yellow-800">
                  <li><strong>GI upset</strong> (most common): nausea, diarrhea or bloating, often easing with time or an extended-release form [9]</li>
                  <li><strong>Vitamin B12 deficiency</strong>: risk rises with years of use. In one long study 4.3% had low B12 at 5 years, against 2.3% on placebo [8]</li>
                  <li><strong>Lactic acidosis</strong> (rare): serious, and more likely with significant kidney or liver problems [9]</li>
                  <li><strong>Metallic taste</strong>: Some users report this</li>
                  <li><strong>Fatigue</strong>: Occasionally reported with B12 depletion</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6">
                <h4 className="text-xl font-bold text-yellow-900 mb-4">⚠️ Berberine Side Effects</h4>
                <ul className="space-y-3 text-yellow-800">
                  <li><strong>Stomach and bowel upset</strong> (most common): nausea, pain, bloating, constipation or diarrhea [6]. In one trial about a third of people had it for a time [3]</li>
                  <li><strong>Medicine interactions</strong>: it slows liver enzymes that clear many common drugs [5]</li>
                  <li><strong>Not for pregnancy, breastfeeding or infants</strong>: it has been linked to a harmful build-up of bilirubin in babies [6]</li>
                  <li><strong>Kidney or liver disease</strong>: not well studied, so don't assume it is safe</li>
                  <li><strong>Long-term safety</strong>: unknown. Most trials lasted about 3 months</li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg mb-8">
              <h4 className="font-bold text-red-900 mb-3">🚫 Important Drug Interactions</h4>
              <p className="text-red-800 mb-3">
                <strong>Berberine may interact with:</strong>
              </p>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>• <strong>Blood pressure medications</strong> (may lower BP further)</li>
                <li>• <strong>Diabetes medications</strong> (may cause excessive blood sugar drop)</li>
                <li>• <strong>Medicines cleared by CYP2D6, CYP2C9 or CYP3A4</strong> (berberine raised levels of test drugs in a human study [5]). This group includes some statins, antidepressants and blood pressure tablets</li>
                <li>• <strong>Cyclosporine</strong> and other transplant medicines [6]</li>
                <li>• <strong>Warfarin/blood thinners</strong> (potential increased bleeding risk)</li>
              </ul>
              <p className="text-red-800 mt-4 text-sm">
                <strong>Always consult your doctor before combining berberine with any medication.</strong>
              </p>
            </div>

            <p className="text-gray-700">
              <strong>Bottom line:</strong> neither option is risk-free. Metformin's risks are well mapped and your doctor can monitor them. 
              Berberine's are less well known, so check with a doctor or pharmacist first, above all if you take any medicine.
            </p>
          </section>

          {/* Section 4: Dosing */}
          <section id="dosing" className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Doses Used in Studies</h2>
            
            <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-lg mb-8">
              <h4 className="text-xl font-bold text-indigo-900 mb-4">Berberine: What Trials Used</h4>
              <div className="space-y-4 text-indigo-800">
                <div>
                  <p className="font-semibold">Often 500 mg, three times a day</p>
                  <p className="text-sm">Total 1,500 mg a day, in the trials cited here [3, 4]. This describes the research. It is not a personal recommendation.</p>
                </div>
                <div>
                  <p className="font-semibold">Duration:</p>
                  <p className="text-sm">About 3 months in these trials [3, 4]. Longer use is not well studied.</p>
                </div>
                <div className="bg-indigo-100 border border-indigo-300 rounded p-3 mt-4">
                  <p className="text-sm font-semibold">Before you start:</p>
                  <p className="text-sm">Ask your doctor or pharmacist whether it is suitable for you, what dose to use, and how to check your blood sugar while taking it.</p>
                </div>
              </div>
            </div>

            <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-r-lg mb-8">
              <h4 className="text-xl font-bold text-teal-900 mb-4">Metformin: Typical Dosing</h4>
              <div className="space-y-3 text-teal-800">
                <p>
                  Metformin comes in immediate-release and extended-release forms. Your prescriber sets the dose, usually starting low and 
                  increasing slowly, and adjusts it for kidney function and side effects [9].
                </p>
                <p className="text-sm italic">
                  Don't change or stop a prescribed dose on your own.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-bold text-gray-900 mb-4">If You and Your Doctor Decide to Try Either</h4>
            <ul className="space-y-3 text-gray-700">
              <li>✓ <strong>Take with meals</strong> to minimize digestive upset</li>
                            <li>✓ <strong>Be consistent</strong> – take it at the same times each day</li>
              <li>✓ <strong>Combine with diet & exercise</strong> – these have the strongest evidence for preventing type 2 diabetes [7]</li>
              <li>✓ <strong>Monitor blood sugar</strong> – and know the signs of a low, especially with other diabetes medicines</li>
            </ul>
          </section>

          {/* Lead Magnet Section */}
          <section className="mb-16 bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-xl p-10 text-center">
            <Mail className="w-12 h-12 text-purple-200 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Free 7‑Day Blood Sugar Reset Guide</h2>
            <p className="text-lg text-purple-100 mb-6">
              A simple 7-day plan with meal ideas and tracking sheets to help you build steadier blood sugar habits.
            </p>
            <form className="max-w-md mx-auto flex flex-col gap-3" onSubmit={handleLeadMagnet}>
              <input
                type="text"
                name="name"
                aria-label="First name" autoComplete="given-name" placeholder="First name"
                required
                disabled={isLoading}
                className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <input
                type="email"
                name="email"
                aria-label="Email address" autoComplete="email" placeholder="Your email address"
                required
                disabled={isLoading}
                className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-white text-purple-700 font-bold px-6 py-3 rounded-lg hover:bg-purple-50 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-5 h-5" /> {isLoading ? 'Loading...' : 'Get the Guide'}
              </button>
            </form>
            {message && (
              <p className={`mt-4 font-semibold ${message.type === 'success' ? 'text-emerald-200' : 'text-red-200'}`}>
                {message.type === 'success' ? '✓' : '✗'} {message.text}
              </p>
            )}
            <p className="text-xs text-purple-100 mt-4">
              We'll email you the guide plus occasional health tips. Unsubscribe anytime.{' '}
              <Link to="/privacy" className="underline">Privacy Policy</Link>
            </p>
          </section>

          {/* The Verdict */}
          <section id="verdict" className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Which One Is Right for You?</h2>
            <div className="space-y-6">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-6">
                <h4 className="text-lg font-bold text-emerald-900 mb-3">Metformin is usually the starting point if you:</h4>
                <ul className="space-y-2 text-emerald-800">
                  <li>✓ Have type 2 diabetes, or prediabetes with a high risk of progressing</li>
                  <li>✓ Have been advised by your doctor that medication makes sense for you</li>
                  <li>✓ Want the option with the most long-term research</li>
                  <li>✓ Need insurance coverage (metformin is usually covered)</li>
                  <li>✓ Can have your kidney function and B12 checked from time to time</li>
                </ul>
              </div>
              <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6">
                <h4 className="text-lg font-bold text-blue-900 mb-3">Berberine may be worth discussing with your doctor if you:</h4>
                <ul className="space-y-2 text-blue-800">
                  <li>✓ Can't tolerate metformin and want to know what else is available</li>
                  <li>✓ Have prediabetes and are already working on diet and activity</li>
                  <li>✓ Take no medicines that could interact with it</li>
                  <li>✓ Are not pregnant, breastfeeding or planning a pregnancy</li>
                  <li>✓ Understand that it is a supplement, not a replacement for prescribed treatment</li>
                </ul>
              </div>
              <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6">
                <h4 className="text-lg font-bold text-purple-900 mb-3">What matters most:</h4>
                <p className="text-purple-800">
                  <strong>Lifestyle change beat both.</strong> In the Diabetes Prevention Program, eating better, moving more and losing a modest 
                  amount of weight cut new cases of type 2 diabetes by 58%, against 31% for metformin [7]. Start there, whatever else you and your doctor decide.
                </p>
              </div>
            </div>
          </section>

          {/* ── CTA #2 removed — cross-silo link pointed to /blog/best-diabetes-supplements,
              which does not exist (none of its 5 ranked products could be matched to
              real verifiable listings). The "we compared the top 5" claim was therefore
              unsupported. Do not re-add until a real ranking page exists. ── */}

          {/* References */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Scientific References</h2>
            <p className="text-gray-700 mb-6">
              Each number in square brackets above refers to a source in this list. Select a title to read it.
            </p>
            <div className="space-y-4">
              {citations.map((citation, i) => (
                <div key={i} className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">[{i + 1}]</span> {citation.authors} ({citation.year}). 
                    "<a 
                      href={citation.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-900 underline font-medium"
                    >
                      {citation.title}
                    </a>." <em>{citation.journal}</em>.
                  </p>
                </div>
              ))}
            </div>
            {/* Reviewed-by claim removed: there is no real "Medical Advisory Board" — that
                was a fabricated claim, the same category of problem fixed sitewide in
                SEO.tsx. Do not re-add a reviewer claim unless a real, named reviewer
                exists (see SEO.tsx's reviewedByName/factCheckedBy pattern instead). */}
          </section>

          {/* CTA */}
          <section className="mb-16 bg-gradient-to-br from-emerald-600 to-teal-600 text-white rounded-xl p-10 text-center">
            <Zap className="w-12 h-12 text-emerald-200 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Improvement Plan?</h2>
            <p className="text-lg text-emerald-100 mb-8">
              Food, activity, sleep and monitoring do most of the work. Our 5-step plan shows where to begin.
            </p>
            <Link 
              to="/prediabetes-plan"
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 font-bold px-8 py-4 rounded-xl hover:bg-emerald-50 transition"
            >
              View 5-Step Improvement Plan
              <ArrowRight className="w-5 h-5" />
            </Link>
          </section>

          {/* Related Reading (Silo-Linked) */}
          {siloLinks && siloLinks.length > 0 && (
            <section className="mb-16">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">📚 Related Reading</h2>
                <p className="text-gray-600 mb-6 text-sm">
                  More guides on prediabetes and blood sugar:
                </p>

                <ul className="space-y-4">
                  {siloLinks.slice(0, 4).map((link) => (
                    <li
                      key={link.toArticleId}
                      className="bg-white rounded-lg p-5 border-l-4 border-blue-500 hover:shadow-md transition-shadow"
                    >
                      <Link
                        to={`/blog/${link.toSlug}`}
                        className="block text-blue-700 hover:text-blue-900 font-bold text-lg mb-2 hover:underline"
                      >
                        → {link.toTitle}
                      </Link>
                      <p className="text-sm text-gray-700 mb-2">
                        {link.reason}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* FAQ Section */}
          <FAQSection faqs={berberineFAQs} title="Common Questions About Berberine" enableSchema={true} />

          {/* Footer Disclaimers */}
          <footer className="border-t-2 border-gray-200 pt-8">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h2 className="font-bold text-amber-900 mb-3">⚠️ Medical Disclaimer</h2>
              <p className="text-xs text-amber-800 leading-relaxed">
                This article is for educational purposes only. It is not medical advice. 
                Always consult a qualified healthcare provider before starting supplements or changing medications. 
                ThriveHealth does not diagnose, treat, cure, or prevent disease. Individual results may vary.
              </p>
            </div>
          </footer>
        </article>
      </div>
    </>
  );
};

export default BerberineVsMetformin;

export const blogMeta: BlogArticleMeta = {
  title: "Berberine vs Metformin: What the Evidence Shows",
  excerpt: "What trials show about berberine and metformin for blood sugar, how the side effects compare, and who should avoid berberine.",
  readTime: "10 min read",
  image: "/images/blog/berberine-vs-metformin-comparison.webp",
  path: "/blog/berberine-vs-metformin",
  category: "supplements",
};