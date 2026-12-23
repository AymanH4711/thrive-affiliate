// src/data/articleSiloMap.ts

export interface ArticleMetadata {
  id: string;                    // Unique identifier
  title: string;
  slug: string;                  // URL slug (e.g., /blog/berberine-vs-metformin)
  primarySilo: string;           // Main pillar this belongs to
  secondarySilos: string[];      // Related pillars
  keywords: string[];            // Keywords this article targets
  publishedDate: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  /** false = placeholder page; never suggested to readers. */
  isPublished?: boolean;
}

export const articleSiloMap: ArticleMetadata[] = [
  // WEEK 1 - COMPLETE
  {
    id: 'berberine-vs-metformin',
    title: 'Berberine vs Metformin: What the Evidence Shows',
    slug: 'berberine-vs-metformin',
    primarySilo: 'prediabetes',
    secondarySilos: ['natural-blood-sugar', 'insulin-resistance'],
    keywords: ['berberine metformin', 'prediabetes treatment', 'natural alternatives'],
    publishedDate: '2026-02-16',
    difficulty: 'intermediate',
  },

  // WEEK 2 - PLANNED (Example)
  {
    id: 'prediabetes-warning-signs',
    title: '5 Warning Signs of Prediabetes',
    slug: '5-warning-signs-of-prediabetes',
    primarySilo: 'prediabetes',
    secondarySilos: ['natural-blood-sugar'],
    keywords: ['prediabetes symptoms', 'warning signs', 'early detection'],
    publishedDate: '2026-02-23',
    difficulty: 'beginner',
  },
  {
    id: 'best-foods-blood-sugar',
    title: 'Best Foods for Blood Sugar Control',
    slug: 'best-foods-blood-sugar',
    primarySilo: 'natural-blood-sugar',
    secondarySilos: ['prediabetes', 'weight-wellness'],
    keywords: ['blood sugar foods', 'glucose control diet', 'anti-inflammatory foods'],
    publishedDate: '2026-02-23',
    difficulty: 'beginner',
  },
  {
    // Slug was 'cgm-vs-blood-meter', which matches no route — the live route
    // is /blog/cgm-vs-bgm (App.tsx). The old value silently fell through the
    // /blog/:articleId fallback to /blog.
    id: 'cgm-vs-bgm',
    title: 'CGM vs Blood Glucose Meter: Which Should You Choose?',
    slug: 'cgm-vs-bgm',
    primarySilo: 'glucose-monitoring',
    secondarySilos: ['natural-blood-sugar', 'prediabetes'],
    keywords: ['continuous glucose monitor', 'blood glucose meter', 'CGM vs meter'],
    publishedDate: '2026-03-02',
    difficulty: 'intermediate',
    isPublished: false,
  },
  {
    // Both this and the Ceylon entry below currently render the site's
    // ComingSoon placeholder (their files/pages have isPublished: false).
    // Included so the map is complete once they publish. No page that calls
    // useSiloLinks emits them today: the only live source is berberine, where
    // each scores 0.3 and is filtered by the > 0.3 threshold.
    id: 'post-meal-walks',
    title: 'Post-Meal Walks: The Most Powerful Blood Sugar Tool',
    slug: 'post-meal-walks',
    primarySilo: 'weight-wellness',
    secondarySilos: ['prediabetes', 'natural-blood-sugar'],
    keywords: [
      'prediabetes exercise',
      'best exercises for blood sugar',
      'strength training',
      'walking for blood sugar control',
    ],
    publishedDate: '2026-08-22',
    difficulty: 'beginner',
    isPublished: false,
  },
  {
    id: 'ceylon-cinnamon-diabetes',
    title: 'Why Use Ceylon Cinnamon for Diabetes? Complete 2026 Clinical Guide',
    slug: 'ceylon-cinnamon-diabetes',
    primarySilo: 'insulin-resistance',
    secondarySilos: ['natural-blood-sugar', 'prediabetes'],
    keywords: [
      'ceylon cinnamon',
      'diabetes',
      'prediabetes',
      'blood sugar',
      'natural supplement',
      'insulin sensitivity',
      'coumarin',
    ],
    publishedDate: '2026-08-22',
    difficulty: 'intermediate',
    isPublished: false,
  },

  {
    id: 'prediabetes-vs-type2-diabetes',
    title: 'Prediabetes vs Type 2 Diabetes: What Is the Difference?',
    slug: 'prediabetes-vs-type2-diabetes',
    primarySilo: 'prediabetes',
    secondarySilos: ['natural-blood-sugar'],
    keywords: ['prediabetes vs type 2 diabetes', 'prediabetes symptoms', 'A1C levels'],
    publishedDate: '2026-02-16',
    difficulty: 'beginner',
  },
  {
    id: 'improve-prediabetes-2026',
    title: 'How to Improve Prediabetes: A Step-by-Step Guide',
    slug: 'improve-prediabetes-2026',
    primarySilo: 'prediabetes',
    secondarySilos: ['natural-blood-sugar', 'weight-wellness'],
    keywords: ['improve prediabetes', 'prediabetes treatment', 'prediabetes exercise'],
    publishedDate: '2026-04-07',
    difficulty: 'intermediate',
  },
  {
    id: 'intermittent-fasting-blood-sugar',
    title: 'Intermittent Fasting and Blood Sugar',
    slug: 'intermittent-fasting-blood-sugar',
    primarySilo: 'natural-blood-sugar',
    secondarySilos: ['prediabetes', 'weight-wellness'],
    keywords: ['intermittent fasting blood sugar', 'time restricted eating'],
    publishedDate: '2026-04-08',
    difficulty: 'intermediate',
  },
  {
    id: 'low-carb-diet-for-diabetes-blood-sugar-control-evidence-base',
    title: 'Low-Carb Diets for Diabetes: What the Evidence Shows',
    slug: 'low-carb-diet-for-diabetes-blood-sugar-control-evidence-base',
    primarySilo: 'natural-blood-sugar',
    secondarySilos: ['prediabetes'],
    keywords: ['low carb diet diabetes', 'glucose control diet'],
    publishedDate: '2026-08-01',
    difficulty: 'intermediate',
  },
  {
    id: 'low-carb-restaurant-dining-for-diabetes-evidence-based-dieta',
    title: 'Low-Carb Restaurant Dining With Diabetes',
    slug: 'low-carb-restaurant-dining-for-diabetes-evidence-based-dieta',
    primarySilo: 'natural-blood-sugar',
    secondarySilos: ['prediabetes'],
    keywords: ['low carb restaurant', 'low carb diet diabetes'],
    publishedDate: '2026-08-31',
    difficulty: 'intermediate',
  },
];