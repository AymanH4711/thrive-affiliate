// src/data/authorityPacks.ts
// Authority packs containing clinical citations and semantic entities
// Every link below was checked against PubMed (December 2026). Only add a
// citation after opening its PubMed page and confirming title and authors.

export interface Citation {
  authors: string;
  year: number;
  title: string;
  journal: string;
  url?: string;
}

export interface AuthorityPack {
  pillarId: string;
  entities: string[];
  citations: Citation[];
}

export const authorityPacks: Record<string, AuthorityPack> = {
  "insulin-resistance": {
    pillarId: "insulin-resistance",
    entities: [
      "AMPK activation",
      "HOMA-IR score",
      "Hyperinsulinemia",
      "Mitochondrial dysfunction",
      "Adipose tissue inflammation",
      "Insulin receptor sensitivity",
      "Glucose transporter 4 (GLUT4)",
      "Pancreatic beta-cell function"
    ],
    citations: [
      {
        authors: 'Yin et al.',
        year: 2008,
        title: 'Efficacy of berberine in patients with type 2 diabetes mellitus',
        journal: 'Metabolism',
        url: 'https://pubmed.ncbi.nlm.nih.gov/18442638/'
      }
    ]
  },

  "prediabetes": {
    pillarId: "prediabetes",
    entities: [
      "Impaired Fasting Glucose (IFG)",
      "A1C improvement",
      "Beta-cell function",
      "Glucose tolerance",
      "Lifestyle intervention",
      "Metabolic syndrome",
      "Insulin secretion"
    ],
    citations: [
      {
        authors: 'Knowler et al.',
        year: 2002,
        title: 'Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin',
        journal: 'The New England Journal of Medicine',
        url: 'https://pubmed.ncbi.nlm.nih.gov/11832527/'
      },
      {
        authors: 'American Diabetes Association',
        year: 2023,
        title: 'Standards of Care in Diabetes',
        journal: 'Diabetes Care',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36507634/'
      }
    ]
  },

  "natural-blood-sugar": {
    pillarId: "natural-blood-sugar",
    entities: [
      "Postprandial glucose",
      "Glycemic variability",
      "Alpha-glucosidase inhibitors",
      "Anthocyanins",
      "Polyphenols",
      "Bioavailability",
      "Phytochemicals"
    ],
    citations: [
      {
        authors: 'Johnston et al.',
        year: 2004,
        title: 'Vinegar improves insulin sensitivity to a high-carbohydrate meal in subjects with insulin resistance or type 2 diabetes',
        journal: 'Diabetes Care',
        url: 'https://pubmed.ncbi.nlm.nih.gov/14694010/'
      }
    ]
  },

  "glucose-monitoring": {
    pillarId: "glucose-monitoring",
    entities: [
      "Time in Range (TIR)",
      "Interstitial fluid",
      "MAGE (Mean Amplitude of Glycemic Excursions)",
      "CGM accuracy",
      "Glycemic variability",
      "Continuous glucose monitor",
      "Real-time glucose data"
    ],
    citations: [
      {
        authors: 'Beck et al.',
        year: 2017,
        title: 'Continuous Glucose Monitoring Versus Usual Care in Patients With Type 2 Diabetes Receiving Multiple Daily Insulin Injections: A Randomized Trial',
        journal: 'Annals of Internal Medicine',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28828487/'
      }
    ]
  },

  "weight-wellness": {
    pillarId: "weight-wellness",
    entities: [
      "Metabolic flexibility",
      "Leptin resistance",
      "Visceral fat",
      "Thermogenic effect of food (TEF)",
      "Body composition",
      "Caloric deficit",
      "Metabolic health"
    ],
    citations: []
  },

  "seniors": {
    pillarId: "seniors",
    entities: [
      "Sarcopenia-related diabetes",
      "Polypharmacy",
      "Cognitive decline (Type 3 Diabetes)",
      "Microvascular health",
      "Hypoglycemia risk",
      "Age-related metabolic changes",
      "Fall prevention"
    ],
    citations: [
      {
        authors: 'Kirkman et al.',
        year: 2012,
        title: 'Diabetes in older adults: a consensus report',
        journal: 'Journal of the American Geriatrics Society',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23106132/'
      }
    ]
  }
};