// src/data/faqs.ts
// FAQ data for various pages

export interface FAQItem {
  question: string;
  answer: string;
  searchIntent?: string;
  difficulty?: 'beginner' | 'high' | 'critical';
}

// Berberine vs Metformin FAQs
export const berberineFAQs: FAQItem[] = [
  {
    question: "How does berberine compare to metformin for blood sugar control?",
    answer: "Berberine lowers blood sugar in trials, by about 0.6 to 0.7 HbA1c points on average in people with type 2 diabetes. One small 3-month trial found results similar to metformin. Metformin has much stronger evidence, including large, long trials, so berberine should not be treated as an equal substitute.",
    searchIntent: "comparison",
    difficulty: "high"
  },
  {
    question: "What is the recommended dosage of berberine?",
    answer: "There is no officially recommended dose, because berberine is a supplement and not an approved diabetes treatment. Many trials used 500 mg three times a day for about 3 months. Ask your doctor or pharmacist what is suitable for you.",
    searchIntent: "dosage",
    difficulty: "critical"
  },
  {
    question: "Are there any side effects of berberine?",
    answer: "The most common are nausea, stomach pain, bloating, constipation and diarrhea. Berberine can also interact with many medicines. It should not be used in pregnancy, while breastfeeding, or by infants.",
    searchIntent: "side effects",
    difficulty: "high"
  },
  {
    question: "Can berberine replace metformin completely?",
    answer: "No one should swap metformin for berberine on their own. Berberine is not an approved replacement, and stopping prescribed treatment can let blood sugar rise. If metformin does not suit you, ask your doctor about other options.",
    searchIntent: "replacement",
    difficulty: "critical"
  },
  {
    question: "How long does it take for berberine to work?",
    answer: "In trials, fasting glucose began to fall within the first weeks and results were usually measured at about 3 months. Responses vary, and some people see little change.",
    searchIntent: "timeline",
    difficulty: "beginner"
  },
  {
    question: "Is berberine safe for long-term use?",
    answer: "We do not know. Most trials lasted around 3 months, so long-term safety is not well studied. Use it only with medical supervision, especially if you take other medicines or have kidney or liver disease.",
    searchIntent: "safety",
    difficulty: "high"
  }
];
// ─────────────────────────────────────────────────────────────────────────────
// ADD THIS TO: src/data/faqs.ts
// Append alongside your existing berberineFAQs export
// ─────────────────────────────────────────────────────────────────────────────

export const bestSupplementsFAQs = [
  {
    question: 'Can I take berberine and Metformin at the same time?',
    answer:
      "You should not combine berberine with Metformin without your doctor's approval. Both lower blood sugar through overlapping pathways — taking them together can cause blood sugar to drop too low (hypoglycemia). If you're already on Metformin, talk to your doctor before adding any berberine supplement.",
  },
  {
    question: 'How long does it take for blood sugar supplements to work?',
    answer:
      "Most clinical trials report measurable changes in fasting glucose (mg/dL) within 4–8 weeks of consistent use. Berberine tends to show results faster (sometimes 2–4 weeks), while cinnamon's effects on HbA1c — your 3-month blood sugar average — take longer to appear. Don't judge a supplement by week one.",
  },
  {
    question: 'What is the difference between Ceylon cinnamon and Cassia cinnamon?',
    answer:
      "Ceylon cinnamon (Cinnamomum zeylanicum) is 'true' cinnamon and is safe for daily use. Cassia cinnamon — the common supermarket variety — contains coumarin, a compound that can damage your liver at high supplemental doses. Always check the label: it should say Cinnamomum zeylanicum, not Cinnamomum cassia or Cinnamomum aromaticum.",
  },
  {
    question: 'Are blood sugar supplements safe for seniors over 65?',
    answer:
      "Generally yes, but with important caveats. Seniors are more likely to be on multiple medications, making drug-supplement interactions a real concern. Berberine in particular can interact with blood thinners, statins, and diabetes medications. Always review any new supplement with your doctor or pharmacist before starting — especially if you're over 65.",
  },
  {
    question: 'What does GMP-certified mean, and why does it matter?',
    answer:
      "GMP stands for Good Manufacturing Practice — a set of quality standards enforced by the FDA for supplement manufacturers. A GMP-certified facility means the product was made under strict controls for ingredient purity, potency, and contamination. Without GMP certification, a supplement's label may not accurately reflect what's inside the bottle. Always prioritize GMP-certified products.",
  },
  {
    question: 'Can supplements improve prediabetes completely?',
    answer:
      "Supplements alone cannot improve prediabetes. However, combined with dietary changes, regular physical activity, and better sleep, natural supplements like berberine have been shown in clinical trials to meaningfully lower fasting glucose and HbA1c — bringing some people back into the normal range. Think of supplements as one tool in a larger toolkit.",
  },
  {
    question: 'How do I know if a supplement is actually working?',
    answer:
      "The best way is to track your fasting blood glucose (mg/dL) at home with a glucometer — ideally first thing in the morning before eating. Take a baseline reading for 1–2 weeks before starting a supplement, then compare after 4 weeks and again at 8 weeks. A meaningful drop of 10–20 mg/dL in fasting glucose is a positive sign.",
  },
];
// You can add more FAQ collections for other pages here
// export const otherPageFAQs: FAQItem[] = [...]