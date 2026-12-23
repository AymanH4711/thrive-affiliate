// ThriveHealth360 — prediabetes workplace health program
// Route: /blog/prediabetes-workplace-health-program-science-backed-guide
//
// PROVENANCE: written deterministically (2026-12) after the pSEO generator
// returned unusable output for this keyword and silently substituted
// FALLBACK_SECTIONS. That template was supplement boilerplate, so the rendered
// page described a "natural compound" instead of an employer program, carried
// uncited numbers ("0.3% HbA1c", "5–10 mg/dL"), and repeated variable-
// substitution artifacts ("a this option"). FALLBACK_SECTIONS has since been
// removed from final-test.js. Do not regenerate this file with the old build.
//
// CITATIONS: every numeric outcome claim below is tied to a reference in the
// citations array. The two CDC entries are organisational sources (no DOI).
//
// TODO(owner) — needs human input, not fabricated here:
//   • Named medical reviewer + credential (RD / CDCES) for reviewedBy schema.
//   • Whether to add an email-capture CTA ("Workplace Prediabetes Program
//     Checklist") — no matching component exists yet.
//   • Keyword-volume validation before treating this as a priority page.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleLayout } from '@/components/layout/ArticleLayout';
import type { BlogArticleMeta } from '@/data/types';
import { CitationList, type Citation } from '@/components/clinical/CitationList';
import { AdvisorModeBox } from '@/components/clinical/AdvisorModeBox';

interface SectionImage { path: string; alt: string; caption?: string; }
interface Section { heading: string; body: string; actionTip?: string; image?: SectionImage | null; }
interface FAQItem { q: string; a: string; }
interface ProductDose { name: string; dose: string; }
interface ArticleContent {
  intro: string;
  keyTakeaways: string[];
  stats: { num: string; unit: string; label: string }[];
  sections: Section[];
  faq: FAQItem[];
  productDoses: ProductDose[];
  productName: string | null;
}

const articleContent: ArticleContent = {
  intro:
    "<p>A prediabetes workplace health program is an employer-sponsored effort to help employees with prediabetes avoid type 2 diabetes. Rather than a one-off seminar, a good program pairs a year of structured lifestyle coaching with changes to the workday itself: movement breaks, healthier food options, and support for stress and sleep. This guide explains what the evidence shows, what a quality program includes, and how to join one without disrupting your medical care.</p>",

  keyTakeaways: [
    "CDC-recognized diabetes prevention programs aim for 5–7% weight loss and about 150 minutes of activity a week (CDC, 2024).",
    "In the Diabetes Prevention Program, lifestyle intervention cut progression to type 2 diabetes by 58%, versus 31% with metformin (Knowler et al., 2002).",
    "Early weight loss predicts success: 90% of participants who lost more than 2.5% by week 5 reached the 5% goal by month 4 (Miller et al., 2015).",
    "A three-month team-based workplace contest was associated with lower HbA1c among employees who started with elevated levels (Lévesque et al., 2015).",
    "Programs work best when coaching, movement breaks, healthier food, and stress support are built into the workday rather than added on top of it.",
    "Ask whether your employer's program is CDC-recognized, how long it runs, and who leads the sessions.",
    "Tell your clinician and the coach if you take insulin or a sulfonylurea, because activity can change your medication needs.",
    "Remote and shift workers can often join virtual cohorts, but eligibility and session times vary by employer.",
  ],

  stats: [
    { num: "1 in 3", unit: "US Adults", label: "Have prediabetes, and most do not know it (CDC)" },
    { num: "58%", unit: "Lower Risk", label: "Lifestyle vs. no intervention in the DPP (Knowler 2002)" },
    { num: "CDC", unit: "Recognized", label: "Look for a recognized DPP provider" },
  ],

  sections: [
    {
      heading: "What Is a Workplace Prediabetes Program (and How Does It Work)?",
      body:
        "<p>A workplace prediabetes program is an employer-sponsored initiative that helps employees with prediabetes lower their risk of type 2 diabetes without leaving their jobs. Instead of a single class, it usually combines structured lifestyle coaching, short movement breaks built into the workday, healthier food options at the worksite, and stress-reduction support.</p>\n" +
        "<p>Many employers deliver the program through a CDC-recognized Diabetes Prevention Program (DPP) provider. That matters because recognition means the curriculum follows a reviewed, evidence-based structure rather than a generic wellness pitch.</p>\n" +
        "<h3>How the program works in practice</h3>\n" +
        "<p>Most programs run as a cohort. A trained coach leads weekly sessions for the first few months, then monthly maintenance sessions for the rest of the year. Between sessions, participants track food, activity, and weight, and the coach reviews progress and adjusts goals. Some employers add on-site walking groups, standing desks, or cafeteria changes so the healthy choice is also the easy choice during the workday.</p>\n" +
        "<p>Working conditions themselves influence risk. Occupational stress and health behaviors have been linked to prediabetic states in office workers (Ryu et al., 2018), and readiness to adopt a healthier lifestyle varies widely among worksite adults with prediabetes (Chen & Lin, 2010). A well-designed program accounts for both: it reduces friction in the environment and supports the habits each employee is ready to change.</p>",
      actionTip:
        "Ask HR whether the program is CDC-recognized and whether sessions happen during paid work time.",
      image: null,
    },
    {
      heading: "Does It Work? What the Evidence Shows",
      body:
        "<p>The strongest evidence for this approach comes from the Diabetes Prevention Program (DPP), a large randomized trial in adults with impaired glucose tolerance. Intensive lifestyle intervention reduced progression to type 2 diabetes by 58%, compared with 31% for metformin (Knowler et al., 2002). That is the benchmark any workplace program is ultimately trying to reproduce.</p>\n" +
        "<p>Workplace delivery has its own evidence base. In a worksite diabetes prevention trial, early weight loss predicted who would succeed: only 11.1% and 12.5% of participants who failed to lose at least 2.5% of body weight in the first month went on to lose 5% or more by months 4 and 7 (Miller et al., 2015).</p>\n<p>Among participants who had already lost more than 2.5% by week 5, 90% reached the 5% goal by month 4 and 89% by month 7 (Miller et al., 2015). The practical lesson is that early momentum matters, and coaches should intervene quickly when the first month stalls.</p>\n" +
        "<p>A three-month, team-based workplace contest in Quebec enrolled about 900 employees; those with elevated HbA1c significantly reduced it over the program (Lévesque et al., 2015). The published abstract does not report an effect size, so the honest summary is directional: HbA1c moved in the right direction, not by a specific amount.</p>\n" +
        "<h3>What the evidence does and does not show</h3>\n" +
        "<p>These studies support structured, coached programs for weight and glucose control. They do not support the idea that a workplace program replaces medical care, and they do not show that every app, challenge, or wellness perk produces the same result. Program design, coach quality, and how long people stay engaged all matter.</p>",
      actionTip:
        "Track your weight and activity weekly for the first month; early progress is the best signal that the program is working for you.",
      image: {
        path: "/images/blog/prediabetes-workplace-health-program-science-backed-guide/benefits.webp",
        alt: "Coworkers walking and eating a healthy lunch during a workplace prediabetes program",
        caption: "Structured coaching and movement breaks may support better glucose control over time.",
      },
    },
    {
      heading: "What an Effective Program Includes",
      body:
        "<p>A quality program follows a defined curriculum rather than a loose collection of lunch-and-learns. The CDC-recognized National Diabetes Prevention Program is the most widely used standard, and its structure gives you a practical checklist for comparing providers.</p>\n" +
        "<h3>What a CDC-recognized program includes</h3>\n" +
        "<ul>\n" +
        "<li><strong>A full year of support.</strong> Roughly 16 weekly core sessions, followed by less frequent maintenance sessions through the 12-month mark.</li>\n" +
        "<li><strong>A trained coach.</strong> Sessions are led by a coach who has completed CDC-approved training, not a volunteer reading a slide deck.</li>\n" +
        "<li><strong>A weight-loss goal of 5–7% of body weight</strong> (CDC, 2024).</li>\n" +
        "<li><strong>At least 150 minutes of moderate activity per week</strong> (CDC, 2024).</li>\n" +
        "<li><strong>Tracking and feedback.</strong> Food, activity, and weight logs reviewed with the coach so goals can be adjusted.</li>\n" +
        "</ul>\n" +
        "<p>Programs that skip the maintenance phase, use untrained facilitators, or treat the program as a one-time challenge tend to lose the engagement that makes the year-long format work.</p>",
      actionTip:
        "Compare any program you are offered against the five items above before you enroll.",
      image: null,
    },
    {
      heading: "Practical Daily Tips at Work",
      body:
        "<p>Habits stick when they fit the day you already have. These are the changes participants most often keep after the program ends.</p>\n" +
        "<h3>Move in small blocks</h3>\n" +
        "<ul>\n" +
        "<li>Take a short movement break every hour: stand, stretch, or walk to a farther printer or water station.</li>\n" +
        "<li>Turn one meeting a day into a walking meeting, or take the call standing up.</li>\n" +
        "<li>Take the stairs for one floor and build from there.</li>\n" +
        "<li>Use the first ten minutes of lunch for a brisk walk before you eat.</li>\n" +
        "</ul>\n" +
        "<h3>Make the healthy choice the easy choice</h3>\n" +
        "<ul>\n" +
        "<li>Pack lunch two days a week and keep a backup plan for the days you do not.</li>\n" +
        "<li>Keep water and a protein snack at your desk so the vending machine is not the default.</li>\n" +
        "<li>Fill half the plate with vegetables before adding the rest.</li>\n" +
        "<li>Eat away from your screen so you notice when you are full.</li>\n" +
        "</ul>\n" +
        "<h3>Protect sleep and recovery</h3>\n" +
        "<ul>\n" +
        "<li>Keep a consistent bedtime, including on weekends where you can.</li>\n" +
        "<li>Put screens away for the last half hour before bed.</li>\n" +
        "<li>Tell your coach if shift work is wrecking your sleep; session timing can often be adjusted.</li>\n" +
        "</ul>\n" +
        "<p>These habits are the same foundations covered in the ThriveHealth360 prediabetes diet and exercise guides, linked at the end of this article.</p>",
      actionTip:
        "Pick one movement habit and one food habit to start this week; add a third only once the first two feel automatic.",
      image: null,
    },
    {
      heading: "Risks & Who Needs Medical Clearance",
      body:
        "<p>Workplace programs are generally low-risk, but a few situations deserve a conversation with a clinician before you start or intensify activity.</p>\n" +
        "<h3>Blood sugar that can drop too low</h3>\n" +
        "<p>If you take insulin or a sulfonylurea, increased activity and weight loss can lower blood sugar more than expected. Ask your prescriber whether your medication dose needs review before the program begins, and learn the signs of hypoglycemia: shakiness, sweating, confusion, and a rapid heartbeat.</p>\n" +
        "<h3>Injuries when activity ramps up</h3>\n" +
        "<p>Going from a desk-bound day to daily workouts is a common way to strain a knee or back. Increase activity gradually, wear supportive shoes, and stop if pain worsens rather than working through it.</p>\n" +
        "<h3>Who should get clearance first</h3>\n" +
        "<ul>\n" +
        "<li>Anyone with known heart disease, chest pain on exertion, or uncontrolled blood pressure.</li>\n" +
        "<li>People with diabetic eye disease, nerve damage, or foot ulcers, who may need activity modifications.</li>\n" +
        "<li>Anyone who is pregnant, recovering from surgery, or managing kidney or liver disease.</li>\n" +
        "</ul>\n" +
        "<h3>Screening results and privacy</h3>\n" +
        "<p>Some programs include a screening test or lab work. Ask who sees the result, where it is stored, and whether it is shared with your manager. Individual health information should stay with the program staff and your clinician, not with your supervisor.</p>",
      actionTip:
        "Bring your medication list to your first session and ask the coach what to do if you feel lightheaded during activity.",
      image: {
        path: "/images/blog/prediabetes-workplace-health-program-science-backed-guide/precautions.webp",
        alt: "Workplace health coach leading a group session with employees",
        caption: "A coach-led session may help you plan activity that fits your health needs.",
      },
    },
    {
      heading: "How to Choose a Quality Program",
      body:
        "<p>Program quality varies enormously, and the label \"wellness\" tells you very little. Before you enroll, ask five questions.</p>\n" +
        "<h3>1. Is the program CDC-recognized?</h3>\n" +
        "<p>Recognition means the curriculum has been reviewed against the national Diabetes Prevention Program standards. A provider that cannot confirm recognition is worth questioning.</p>\n" +
        "<h3>2. Who leads the sessions?</h3>\n" +
        "<p>Ask whether the coach has completed CDC-approved training and whether the same coach stays with your cohort for the full year.</p>\n" +
        "<h3>3. Does it last a full year?</h3>\n" +
        "<p>The core sessions are only the start. Maintenance sessions are where most of the habit change is consolidated, so a program that ends after eight weeks is not the same product.</p>\n" +
        "<h3>4. Does the provider report outcomes?</h3>\n" +
        "<p>Ask what percentage of participants complete the program and what average weight change they report. A provider that cannot answer is not measuring itself.</p>\n" +
        "<h3>5. How is your health data protected?</h3>\n" +
        "<p>Confirm in writing who collects your data, who can see it, and how long it is kept. Aggregate reporting to your employer is normal; individual results shared with your manager are not.</p>",
      actionTip:
        "Write the five answers down and compare two providers before you commit to either.",
      image: null,
    },
    {
      heading: "Comparing Your Options",
      body:
        "<p>Workplace programs are one option among several. The table below compares the main approaches on what they actually do, so you can see where a program fits alongside medical care.</p>\n" +
        "<div class=\"tbl-wrap\"><table class=\"md-table\">\n" +
        "<thead><tr><th class=\"tbl-th\">Option</th><th class=\"tbl-th\">What it involves</th><th class=\"tbl-th\">Best for</th><th class=\"tbl-th\">Limitations</th></tr></thead>\n" +
        "<tbody>\n" +
        "<tr class=\"tbl-row-odd\"><td class=\"tbl-td\">CDC-recognized DPP at work</td><td class=\"tbl-td\">Year-long coached program with weekly core sessions, tracking, and a 5–7% weight-loss goal (CDC, 2024)</td><td class=\"tbl-td\">Employees who want structure, accountability, and peer support</td><td class=\"tbl-td\">Requires an employer or provider to offer it; results depend on attendance</td></tr>\n" +
        "<tr class=\"tbl-row-even\"><td class=\"tbl-td\">App-only wellness tool</td><td class=\"tbl-td\">Self-guided tracking, challenges, and generic content</td><td class=\"tbl-td\">People who already have strong habits and want light accountability</td><td class=\"tbl-td\">Little coaching or human feedback; easy to abandon</td></tr>\n" +
        "<tr class=\"tbl-row-odd\"><td class=\"tbl-td\">Clinical care, including metformin</td><td class=\"tbl-td\">Clinician-managed treatment; metformin reduced progression by 31% in the DPP (Knowler et al., 2002)</td><td class=\"tbl-td\">People who need medical management or do not respond to lifestyle change alone</td><td class=\"tbl-td\">Medication can cause side effects and requires monitoring</td></tr>\n" +
        "<tr class=\"tbl-row-even\"><td class=\"tbl-td\">Dietary supplements</td><td class=\"tbl-td\">Products marketed for blood sugar support</td><td class=\"tbl-td\">Not a standalone option</td><td class=\"tbl-td\">Adjunct at most; not a replacement for coaching, activity, or prescribed care</td></tr>\n" +
        "</tbody></table></div>\n" +
        "<p>The strongest results in the DPP came from combining structured lifestyle change with ongoing support (Knowler et al., 2002). A workplace program is most useful when it sits alongside your clinician's plan, not instead of it.</p>",
      actionTip:
        "Ask your clinician how a workplace program should fit with any medication you already take.",
      image: null,
    },
  ],

  faq: [
    {
      q: "What is a prediabetes workplace health program?",
      a: "It is an employer-sponsored program that helps employees with prediabetes lower their risk of type 2 diabetes. Most combine a year of structured lifestyle coaching, often through a CDC-recognized Diabetes Prevention Program, with workday changes such as movement breaks, healthier food options, and stress-reduction support.",
    },
    {
      q: "Does a workplace program actually lower HbA1c?",
      a: "The evidence is encouraging but not uniform. In the Diabetes Prevention Program, intensive lifestyle intervention cut progression to type 2 diabetes by 58%, compared with 31% for metformin (Knowler et al., 2002). A three-month team-based workplace contest was associated with lower HbA1c among employees who started with elevated levels, though the published abstract does not report a specific effect size (Lévesque et al., 2015).",
    },
    {
      q: "Can I join if I already take diabetes medication?",
      a: "Yes, but tell your clinician and the program coach. Increased activity and weight loss can change how much medication you need, and your prescriber may want to review your dose before you start. Never stop or change a prescribed medicine on your own.",
    },
    {
      q: "How long before I see results?",
      a: "Many programs run for a full year, with weekly core sessions for roughly the first four months and less frequent maintenance sessions afterward. Weight and activity often change within the first few weeks, while HbA1c reflects a longer stretch of average blood sugar, so give it at least three months before judging progress.",
    },
    {
      q: "Does my employer pay for it, and what does it cost?",
      a: "Coverage varies. Many employers cover the program fully as a preventive benefit, and some health plans reimburse CDC-recognized programs. Ask HR whether the program is an employee benefit, whether dependents can join, and whether there is any cost for coaching materials or lab work.",
    },
    {
      q: "Can remote or shift workers take part?",
      a: "Often yes. Many CDC-recognized providers offer virtual cohorts, and some run separate tracks for shift workers. Confirm session times, whether sessions are live or recorded, and whether your employer's eligibility rules cover remote employees.",
    },
    {
      q: "How is my health data protected?",
      a: "Ask who collects your screening results, weight, and activity data, where it is stored, and who can see it. A reputable provider should explain this in writing and should not share individual results with your manager. Aggregated, de-identified outcome reporting is normal; individual disclosure to supervisors is not.",
    },
    {
      q: "How do I ask HR about starting a program?",
      a: "Ask whether a CDC-recognized Diabetes Prevention Program is already available, who coordinates it, and how to enroll. If nothing exists, point HR to the CDC's National Diabetes Prevention Program, which lists recognized providers and explains how employers can offer one.",
    },
  ],

  productDoses: [],
  productName: null,
};

const citations: Citation[] = [
  {
    id: "Miller2025",
    authors: "Miller CK, King D, Fujita K, et al.",
    year: 2025,
    title: "Stage-based analysis of an adaptive worksite intervention trial for diabetes prevention",
    journal: "Patient Education and Counseling",
    doi: "10.1016/j.pec.2025.108671",
    pmid: "39847987",
    url: "https://doi.org/10.1016/j.pec.2025.108671",
    status: "verified",
  },
  {
    id: "Lévesque2015",
    authors: "Lévesque V, Poirier P, Després JP, et al.",
    year: 2015,
    title: "Assessing and targeting key lifestyle cardiovascular risk factors at the workplace: effect on hemoglobin A1c levels",
    journal: "Annals of Medicine",
    doi: "10.3109/07853890.2015.1091943",
    pmid: "26542534",
    url: "https://doi.org/10.3109/07853890.2015.1091943",
    status: "verified",
  },
  {
    id: "Miller2015",
    authors: "Miller CK, Nagaraja HN, Weinhold KR",
    year: 2015,
    title: "Early weight-loss success identifies nonresponders after a lifestyle intervention in a worksite diabetes prevention trial",
    journal: "Journal of the Academy of Nutrition and Dietetics",
    doi: "10.1016/j.jand.2015.04.022",
    pmid: "26095435",
    url: "https://doi.org/10.1016/j.jand.2015.04.022",
    status: "verified",
  },
  {
    id: "Knowler2002",
    authors: "Knowler WC, Barrett-Connor E, Fowler SE, et al.",
    year: 2002,
    title: "Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin",
    journal: "New England Journal of Medicine",
    doi: "10.1056/NEJMoa012512",
    pmid: "11832527",
    url: "https://doi.org/10.1056/NEJMoa012512",
    status: "verified",
  },
  {
    id: "Chen2010",
    authors: "Chen SF, Lin CC",
    year: 2010,
    title: "The predictors of adopting a health-promoting lifestyle among work site adults with prediabetes",
    journal: "Journal of Clinical Nursing",
    doi: "10.1111/j.1365-2702.2010.03320.x",
    pmid: "20846221",
    url: "https://doi.org/10.1111/j.1365-2702.2010.03320.x",
    status: "verified",
  },
  {
    id: "Ryu2018",
    authors: "Ryu H, Moon J, Jung J",
    year: 2018,
    title: "Influence of health behaviors and occupational stress on prediabetic state among male office workers",
    journal: "International Journal of Environmental Research and Public Health",
    doi: "10.3390/ijerph15061264",
    pmid: "29904033",
    url: "https://doi.org/10.3390/ijerph15061264",
    status: "verified",
  },
  {
    id: "CDC-Prediabetes",
    authors: "Centers for Disease Control and Prevention",
    year: 2024,
    title: "Prediabetes – Your Chance to Prevent Type 2 Diabetes",
    journal: "CDC",
    url: "https://www.cdc.gov/diabetes/prevention-type-2/prediabetes-prevent-type-2.html",
    status: "confirmed",
    note: "Organisational source; no DOI. Statistics on prevalence and unawareness.",
  },
  {
    id: "CDC-DPP",
    authors: "Centers for Disease Control and Prevention",
    year: 2024,
    title: "National Diabetes Prevention Program",
    journal: "CDC",
    url: "https://www.cdc.gov/diabetes-prevention/index.html",
    status: "confirmed",
    note: "Organisational source; no DOI. Program structure, 5–7% weight-loss goal, and activity target.",
  },
];

// FAQPage schema is generated from the same array the page renders, so the
// structured data can never drift from the visible questions.
const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: "Prediabetes Workplace Health Program: Science-Backed Guide",
      description:
        "What the evidence shows about workplace prediabetes programs, what a quality program includes, and how to join one safely.",
      url: "https://thrivehealth360.org/blog/prediabetes-workplace-health-program-science-backed-guide",
      image:
        "https://thrivehealth360.org/images/blog/prediabetes-workplace-health-program-science-backed-guide/hero.webp",
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      author: {
        "@type": "Organization",
        name: "ThriveHealth360",
        url: "https://thrivehealth360.org",
      },
      publisher: {
        "@type": "Organization",
        name: "ThriveHealth360",
        url: "https://thrivehealth360.org",
      },
      // TODO(owner): add reviewedBy + lastReviewed once a named RD/CDCES has
      // reviewed this page. No reviewer is claimed today.
    },
    {
      "@type": "FAQPage",
      mainEntity: articleContent.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const PrediabetesWorkplaceHealthProgramScienceBackedGuidArticle: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <ArticleLayout
      seo={{
        title: "Prediabetes Workplace Health Program: Science-Backed Guide",
        description:
          "Prediabetes workplace health program: what the evidence shows, what a quality program includes, and how to join one safely at work.",
        keywords:
          "prediabetes workplace health program, workplace diabetes prevention, CDC-recognized DPP, prediabetes at work, employee wellness",
        image:
          "/images/blog/prediabetes-workplace-health-program-science-backed-guide/hero.webp",
        url: "/blog/prediabetes-workplace-health-program-science-backed-guide",
        articleType: "educational",
        schema: articleSchema,
      }}
      category="lifestyle"
      title="Prediabetes Workplace Health Program: Science-Backed Guide"
      readTime="11 min read"
      publishedDate="December 7, 2026"
    >
      <figure style={{ marginBottom: "2rem", borderRadius: "0.75rem", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,.08)" }}>
        <img
          src={"/images/blog/prediabetes-workplace-health-program-science-backed-guide/hero.webp"}
          alt={"Employee checking his blood glucose with a meter at a workplace health program session"}
          width={800}
          height={480}
          loading="eager"
          style={{ width: "100%", height: "auto", display: "block", aspectRatio: "5/3", objectFit: "cover" }}
        />
        <figcaption style={{ background: "#f3f4f6", textAlign: "center", fontSize: ".8rem", color: "#4b5563", padding: ".5rem 1rem", fontStyle: "italic" }}>
          A workplace program may support healthier habits during the workday.
        </figcaption>
      </figure>

      <nav style={{ background: "#fafafa", border: "1px solid #e5e7eb", borderRadius: ".875rem", padding: "1.25rem 1.5rem", margin: "2rem 0" }}>
        <div style={{ fontWeight: 700, color: "#064e3b", fontSize: ".9rem", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: ".75rem" }}>
          📋 In This Article
        </div>
        <ol style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".3rem", margin: 0, padding: 0 }}>
          {articleContent.sections.map((sec, i) => (
            <li key={i} style={{ fontSize: ".85rem" }}>
              <span style={{ fontWeight: 700, color: "#16a34a", minWidth: "1.5rem", display: "inline-block" }}>{i + 1}.</span>{" "}
              <a href={`#section-${i + 1}`} style={{ fontSize: ".9rem", color: "#374151", textDecoration: "none", borderBottom: "1px dashed #e5e7eb", paddingBottom: ".1rem" }}>
                {sec.heading}
              </a>
            </li>
          ))}
          <li style={{ fontSize: ".85rem" }}>
            <span style={{ fontWeight: 700, color: "#16a34a", minWidth: "1.5rem", display: "inline-block" }}>{articleContent.sections.length + 1}.</span>{" "}
            <a href="#faq" style={{ fontSize: ".9rem", color: "#374151", textDecoration: "none", borderBottom: "1px dashed #e5e7eb", paddingBottom: ".1rem" }}>Frequently Asked Questions</a>
          </li>
        </ol>
      </nav>

      <div className="text-lg leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: articleContent.intro }} />

      <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-10">
        <h2 className="text-blue-900 font-bold text-lg mb-3">Key Takeaways</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-gray-800">
          {articleContent.keyTakeaways.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {articleContent.stats.map((s, i) => (
          <div key={i} className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-5 text-center">
            <div className="text-3xl font-bold text-emerald-900">{s.num}</div>
            <span className="text-xs font-bold text-emerald-600 block">{s.unit}</span>
            <p className="text-xs text-gray-600 mt-1.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mb-10">
        <AdvisorModeBox
          title="Clinical Advisor Summary"
          evidence="moderate"
          summary="Structured, coached workplace programs can help employees with prediabetes lose weight and improve glucose control, but they work best alongside regular medical care. People taking insulin or a sulfonylurea should review medication needs with their clinician before increasing activity."
          caveats={[
            "Program quality varies; look for CDC recognition and trained coaches.",
            "A workplace program can reduce reliance on medication over time, but changes to prescribed treatment should be made by your doctor based on follow-up testing — not decided independently.",
          ]}
        />
      </div>

      {articleContent.sections.map((sec, idx) => (
        <section key={idx} id={`section-${idx + 1}`} className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-emerald-600 pl-4 mb-4">{sec.heading}</h2>
          {sec.image && sec.image.path && (
            <figure className="mb-5 rounded-xl overflow-hidden shadow-md">
              <img src={sec.image.path} alt={sec.image.alt} width={1000} height={667} loading="lazy" className="w-full h-auto" />
              {sec.image.caption && <figcaption className="bg-gray-50 text-center text-xs text-gray-500 italic py-2">{sec.image.caption}</figcaption>}
            </figure>
          )}
          <div className="section-body" dangerouslySetInnerHTML={{ __html: sec.body }} />
          {sec.actionTip && (
            <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 mt-5 text-amber-900">{sec.actionTip}</div>
          )}
        </section>
      ))}

      <section className="mb-12 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="text-xl font-bold text-emerald-900 mb-3">Related Guides</h2>
        <ul className="space-y-2 text-emerald-800">
          <li><Link to="/prediabetes-plan" className="underline hover:text-emerald-950">The 5-Step Prediabetes Plan</Link> — the full step-by-step roadmap.</li>
          <li><Link to="/prediabetes-diet" className="underline hover:text-emerald-950">Prediabetes diet and nutrition guide</Link> — what to eat for steadier blood sugar.</li>
          <li><Link to="/prediabetes-exercise" className="underline hover:text-emerald-950">Prediabetes exercise guide</Link> — how to build an activity routine safely.</li>
          <li><Link to="/prediabetes-sleep-stress" className="underline hover:text-emerald-950">Sleep and stress guide</Link> — why rest and stress management matter for glucose.</li>
        </ul>
      </section>

      <section id="faq" className="mt-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-2.5">
          {articleContent.faq.map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className={`w-full text-left flex items-center gap-3.5 p-4.5 font-semibold text-gray-900 ${openFaq === i ? "bg-emerald-50" : "bg-white"}`}
              >
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                  {openFaq === i ? "−" : "+"}
                </span>
                {item.q}
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4.5 pl-16 text-gray-600 leading-relaxed">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <CitationList citations={citations} />
    </ArticleLayout>
  );
};

export default PrediabetesWorkplaceHealthProgramScienceBackedGuidArticle;

export const blogMeta: BlogArticleMeta = {
  title: "Prediabetes Workplace Health Program: Science-Backed Guide",
  excerpt:
    "What the evidence shows about workplace prediabetes programs, what a quality program includes, and how to join one safely at work.",
  readTime: "11 min read",
  image: "/images/blog/prediabetes-workplace-health-program-science-backed-guide/hero.webp",
  thumbnail: "/images/blog/prediabetes-workplace-health-program-science-backed-guide/thumb.webp",
  path: "/blog/prediabetes-workplace-health-program-science-backed-guide",
  category: "prediabetes",
};
