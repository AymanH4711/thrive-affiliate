// src/App.tsx
import { Suspense, lazy } from "react";
import { BrowserRouter, Link, Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { ScrollManager } from "./components/layout/ScrollManager";
import { SEO } from "./components/seo/SEO";
import NotFoundPage from "./pages/NotFoundPage";

// ── Lightweight placeholder for articles temporarily pulled from the site ──
const ComingSoon = ({ title }: { title?: string }) => (
  <div className="max-w-2xl mx-auto px-6 py-24 text-center">
    <SEO
      title="Article Coming Soon | ThriveHealth360"
      description="We are updating this article. Please check back soon."
      schemaType="WebPage"
      noindex
    />
    <h1 className="text-3xl font-bold text-gray-900 mb-4">
      {title ?? "This Article Is Coming Soon"}
    </h1>
    <p className="text-gray-600 mb-8">
      We're currently updating this article to make sure every product and
      recommendation meets our evidence and sourcing standards. Please check
      back soon.
    </p>
    <Link
      to="/blog"
      className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
    >
      ← Back to Blog
    </Link>
  </div>
);

// ── Main Pages ────────────────────────────────────────────────────────────────
// HomePage AND all individual blog articles stay eager (static imports), not lazy.
import HomePage from "./pages/HomePage";

import PrediabetesVsType2Diabetes from "./pages/blog/Prediabetes-Support/PrediabetesVsType2Diabetes";
import InsulinSensitivityFAQ2026 from "./pages/blog/Prediabetes-Support/InsulinSensitivityFAQ2026";
import ImprovePrediabetes2026 from "./pages/blog/Prediabetes-Support/ImprovePrediabetes2026";
import PrediabetesWorkplaceHealthProgramScienceBackedGuidArticle from "./pages/blog/Prediabetes-Support/prediabetes_workplace_health_program-article";
import IntermittentFastingBloodSugar from "./pages/blog/Diet&BloodSugar-Control/IntermittentFastingBloodSugar";
import BestFoodsBloodSugar from "./pages/blog/Diet&BloodSugar-Control/BestFoodsBloodSugar";
import LowCarbDietForDiabetesBloodSugarControlEvidenceBasArticle from "./pages/blog/Diet&BloodSugar-Control/low-carb-diet-for-diabetes-blood-sugar-c-article";
import LowcarbRestaurantDiningForDiabetesEvidenceBasedDieArticle from "./pages/blog/Diet&BloodSugar-Control/low-carb-restaurant-dining-for-diabetes-evidence-based-diet-article";
import PostMealWalkingBloodSugarControlArticle from "./pages/blog/Exercise&Movement/PostMealWalkingBloodSugarControlArticle";
import ExerciseForBloodSugarControlInType2DiabetesScienceArticle from "./pages/blog/Exercise&Movement/ExerciseForBloodSugarControlInType2DiabetesScienceArticle";
import CGMvsBloodGlucoseMeter from "./pages/blog/Glucose-Monitoring/CGMvsBloodGlucoseMeter";
import BerberineVsMetformin from "./pages/blog/Supplements&Natural-Health/BerberineVsMetformin";
import GlucoTrustDiabetesScienceBackedBenefitArticle from "./pages/blog/Supplements&Natural-Health/glucotrust-diabetes-science-backed-benef-article";
import DiabetesBloodSugarManagementScienceBackedBenefitsHArticle from "./pages/blog/Supplements&Natural-Health/diabetes-blood-sugar-management-science--article";
import FiveWarningSignsPrediabetes from "./pages/blog/Featured-Article/5WarningSignsPrediabetes";

// ── NEW articles ──────────────────────────────────────────────────────────────
import BestSupplementStackingForType2DiabetesScienceBackeArticle from "./pages/blog/Supplements&Natural-Health/best-supplement-stacking-for-type-2-diab-article";
import BestDiabetesSupplementStackingForBloodSugarControlArticle from "./pages/blog/Supplements&Natural-Health/BestDiabetesSupplementStackingForBloodSugarControlArticle";

import SleepQualityAndType2DiabetesScienceBackedGuideArticle from "./pages/blog/Sleep&Stress-Management/SleepQualityAndType2DiabetesScienceBackedGuideArticle";
// BlogArticlePage is the fallback for any article not given its own route
import BlogArticlePage from "./pages/BlogArticlePage";
import BlogPage from "./pages/BlogPage";
import TopicsPage from "./pages/TopicsPage";

const AboutPage        = lazy(() => import("./pages/AboutPage"));
const ResourcesPage     = lazy(() => import("./pages/ResourcesPage"));

// ── Utility / Legal Pages ─────────────────────────────────────────────────────
const ContactPage             = lazy(() => import("./pages/utility/ContactPage"));
const TermsOfService          = lazy(() => import("./pages/utility/TermsOfService"));
const MedicalDisclaimerPage   = lazy(() => import("./pages/MedicalDisclaimerPage"));
const AffiliateDisclosurePage = lazy(() => import("./pages/AffiliateDisclosurePage"));
const PrivacyPage             = lazy(() => import("./pages/utility/PrivacyPolicy"));

// ── Blog: Sleep & Stress Management ───────────────────────────────────────
// (commented out; missing file)
// const SleepBloodSugar = lazy(() => import("./pages/blog/Sleep&Stress-Management/SleepBloodSugar"));

// ── Book ──────────────────────────────────────────────────────────────────────
const BloodSugarResetBook = lazy(() => import("./books/BloodSugarResetBook"));

// ── Prediabetes Pillar Pages ──────────────────────────────────────────────────
const PrediabetesSupportHub     = lazy(() => import("./pages/prediabetes/PrediabetesSupportHub"));
const PrediabetesSignsPage      = lazy(() => import("./pages/prediabetes/PrediabetesSignsPage"));
const PrediabetesPlanPage       = lazy(() => import("./pages/reversal-plan/PrediabetesPlanPage"));
const PrediabetesDietPage       = lazy(() => import("./pages/reversal-plan/PrediabetesDietPage"));
const PrediabetesExercisePage   = lazy(() => import("./pages/reversal-plan/PrediabetesExercisePage"));
const PrediabetesMonitoringPage = lazy(() => import("./pages/reversal-plan/PrediabetesMonitoringPage"));
const PrediabetesSleepStressPage = lazy(() => import("./pages/educational/PrediabetesSleepStressPage"));

// ── Educational Pillars ───────────────────────────────────────────────────────
const InsulinResistanceManagement = lazy(() => import("./pages/educational/InsulinResistanceManagement"));
const NaturalBloodSugar           = lazy(() => import("./pages/educational/NaturalBloodSugar"));
const GlucoseMonitoringTools      = lazy(() => import("./pages/educational/GlucoseMonitoringTools"));

// ── Other Pillars ─────────────────────────────────────────────────────────────
const WeightWellness           = lazy(() => import("./pages/weight-wellness/WeightWellness"));
const SeniorsGlucoseMonitoring = lazy(() => import("./pages/seniors/SeniorsGlucoseMonitoring"));

// ── Supplements / Shop ────────────────────────────────────────────────────────
const SupplementsPage           = lazy(() => import("./pages/SupplementsPage"));
const BloodSugarSupportCategory = lazy(() => import("./pages/supplements/BloodSugarSupportCategory"));
const InsulinSensitivityCategory = lazy(() => import("./pages/supplements/InsulinSensitivityCategory"));
const DiabetesSolutionKitGuide = lazy(() => import("./pages/supplements/DiabetesSolutionKitGuide"));
const GeneralWellnessCategory   = lazy(() => import("./pages/supplements/GeneralWellnessCategory"));
const MetabolicWeightCategory   = lazy(() => import("./pages/supplements/MetabolicWeightCategory"));

// ── Tools ─────────────────────────────────────────────────────────────────────
const BloodSugarQuiz       = lazy(() => import("./pages/tools/BloodSugarQuiz"));
const SupplementComparison = lazy(() => import("./pages/tools/SupplementComparison"));

// ─────────────────────────────────────────────────────────────────────────────

function RouteFallback() {
  return (
    <div className="flex justify-center items-center py-24" aria-busy="true" aria-live="polite">
      <span className="text-gray-500 text-sm">Loading…</span>
    </div>
  );
}

// Everything except the router, so the build step can render a route in Node
// (scripts/inject-route-meta.mjs) with a StaticRouter around it.
export function AppShell() {
  return (
      <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-emerald-800 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ScrollManager />
        <Header />

        <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
          <Suspense fallback={<RouteFallback />}>
            <Routes>

              {/* ── Main ──────────────────────────────────────────────────── */}
              <Route path="/"          element={<HomePage />} />
              <Route path="/about"     element={<AboutPage />} />
              <Route path="/blog"      element={<BlogPage />} />
              {/* Pattern articles use explicit static /topics/<slug> routes as they are added. */}
              <Route path="/topics"    element={<TopicsPage />} />
              <Route path="/resources" element={<ResourcesPage />} />

              {/* ── Blog: Prediabetes Support ──────────────────────────────── */}
              <Route path="/blog/prediabetes-vs-type2-diabetes" element={<PrediabetesVsType2Diabetes />} />
              <Route path="/blog/insulin-sensitivity-faq-2026" element={<InsulinSensitivityFAQ2026 />} />
              <Route path="/blog/improve-prediabetes-2026"     element={<ImprovePrediabetes2026 />} />
              <Route path="/blog/reverse-prediabetes-2026"     element={<Navigate to="/blog/improve-prediabetes-2026" replace />} />
              <Route path="/blog/prediabetes-workplace-health-program-science-backed-guide" element={<PrediabetesWorkplaceHealthProgramScienceBackedGuidArticle />} />

              {/* ── Blog: Diet & Blood Sugar Control ───────────────────────── */}
              <Route path="/blog/intermittent-fasting-blood-sugar" element={<IntermittentFastingBloodSugar />} />
              <Route path="/blog/best-foods-blood-sugar"  element={<BestFoodsBloodSugar />} />
              <Route path="/blog/low-carb-diet-for-diabetes-blood-sugar-control-evidence-base" element={<LowCarbDietForDiabetesBloodSugarControlEvidenceBasArticle />} />
              <Route path="/blog/low-carb-restaurant-dining-for-diabetes-evidence-based-dieta" element={<LowcarbRestaurantDiningForDiabetesEvidenceBasedDieArticle />} />

              {/* ── Blog: Exercise & Movement ───────────────────────────────── */}
              <Route path="/blog/post-meal-walking-blood-sugar-control" element={<PostMealWalkingBloodSugarControlArticle />} />
              <Route path="/blog/post-meal-walk-blood-sugar-control-evidence-based-dietary-gu" element={<Navigate to="/blog/post-meal-walking-blood-sugar-control" replace />} />
              <Route path="/blog/exercise-for-blood-sugar-control-in-type-2-diabetes-science" element={<ExerciseForBloodSugarControlInType2DiabetesScienceArticle />} />

              {/* ── Blog: Glucose Monitoring ─────────────────────────────────── */}
              <Route path="/blog/cgm-vs-bgm"                   element={<CGMvsBloodGlucoseMeter />} />

              {/* ── Blog: Supplements & Natural Health ──────────────────────── */}
              <Route path="/blog/berberine-vs-metformin" element={<BerberineVsMetformin />} />
              <Route path="/blog/berberine-metformin" element={<Navigate to="/blog/berberine-vs-metformin" replace />} />
              <Route path="/blog/ceylon-cinnamon-diabetes" element={<ComingSoon title="Ceylon Cinnamon for Diabetes — Coming Soon" />} />
              <Route path="/blog/best-diabetes-supplement-stacking-for-blood-sugar-control" element={<BestDiabetesSupplementStackingForBloodSugarControlArticle />} />
              <Route path="/blog/best-diabetes-supplement-stacking-for-blood-sugar-control-sc" element={<Navigate to="/blog/best-diabetes-supplement-stacking-for-blood-sugar-control" replace />} />

              {/* GlucoTrust article */}
              <Route
                path="/blog/glucotrust-diabetes-science-backed-benefits-how-to-use"
                element={<GlucoTrustDiabetesScienceBackedBenefitArticle />}
              />
              <Route
                path="/blog/glucotrust-diabetes-science-backed-benefits"
                element={<Navigate to="/blog/glucotrust-diabetes-science-backed-benefits-how-to-use" replace />}
              />

              {/* Diabetes Blood Sugar Management */}
              <Route
                path="/blog/diabetes-blood-sugar-management-science-backed-benefits-how-"
                element={<DiabetesBloodSugarManagementScienceBackedBenefitsHArticle />}
              />

              {/* ── NEW: Best Supplement Stacking for Type 2 Diabetes ── */}
              <Route
                path="/blog/best-supplement-stacking-for-type-2-diabetes-science-backed"
                element={<BestSupplementStackingForType2DiabetesScienceBackeArticle />}
              />
              <Route
                path="/blog/best-supplement-stacking-for-type-2-diabetes-science-backed-"
                element={<Navigate to="/blog/best-supplement-stacking-for-type-2-diabetes-science-backed" replace />}
              />

              {/* ── Blog: Sleep & Stress Management ─────────────────────────── */}
              <Route path="/blog/sleep-quality-and-type-2-diabetes-science-backed-guide" element={<SleepQualityAndType2DiabetesScienceBackedGuideArticle />} />
              {/* <Route path="/blog/sleep-blood-sugar" element={<SleepBloodSugar />} /> */}

              {/* ── Blog: Featured Article ─────────────────────────────────── */}
              <Route path="/blog/5-warning-signs-of-prediabetes" element={<FiveWarningSignsPrediabetes />} />
              <Route path="/blog/prediabetes-warning-signs"
                     element={<Navigate to="/blog/5-warning-signs-of-prediabetes" replace />} />

              {/* ── Blog fallback ───────────────────────────────────────────── */}
              <Route path="/blog/:articleId" element={<BlogArticlePage />} />

              {/* ── Book ──────────────────────────────────────────────────── */}
              <Route path="/blood-sugar-reset-book" element={<BloodSugarResetBook />} />

              {/* ── Prediabetes Pillars ───────────────────────────────────── */}
              <Route path="/prediabetes-support"   element={<PrediabetesSupportHub />} />
              <Route path="/prediabetes-signs"     element={<PrediabetesSignsPage />} />
              <Route path="/prediabetes-plan"      element={<PrediabetesPlanPage />} />
              <Route path="/reverse-prediabetes"   element={<Navigate to="/prediabetes-plan" replace />} />
              <Route path="/prediabetes-diet"      element={<PrediabetesDietPage />} />
              <Route path="/prediabetes-exercise"  element={<PrediabetesExercisePage />} />
              <Route path="/prediabetes-sleep-stress" element={<PrediabetesSleepStressPage />} />
              <Route path="/prediabetes-monitoring"   element={<PrediabetesMonitoringPage />} />

              {/* ── Educational Pillars ───────────────────────────────────── */}
              <Route path="/insulin-resistance-management" element={<InsulinResistanceManagement />} />
              <Route path="/natural-blood-sugar"           element={<NaturalBloodSugar />} />
              <Route path="/glucose-monitoring-tools"      element={<GlucoseMonitoringTools />} />

              {/* ── Other Pillars ─────────────────────────────────────────── */}
              <Route path="/weight-wellness"           element={<WeightWellness />} />
              <Route path="/seniors-glucose-monitoring" element={<SeniorsGlucoseMonitoring />} />

              {/* ── Supplements / Shop ────────────────────────────────────── */}
              <Route path="/supplements"                    element={<SupplementsPage />} />
              <Route path="/supplements/blood-sugar-support" element={<BloodSugarSupportCategory />} />
              <Route path="/guides/diabetes-solution-kit"    element={<DiabetesSolutionKitGuide />} />
              <Route path="/supplements/insulin-sensitivity"  element={<InsulinSensitivityCategory />} />
              <Route path="/supplements/general-wellness"    element={<GeneralWellnessCategory />} />
              <Route path="/supplements/metabolic-weight"    element={<MetabolicWeightCategory />} />

              {/* ── Tools ─────────────────────────────────────────────────── */}
              <Route path="/tools/blood-sugar-quiz"        element={<BloodSugarQuiz />} />
              <Route path="/tools/supplement-comparison"   element={<SupplementComparison />} />

              {/* ── Utility / Legal ───────────────────────────────────────── */}
              <Route path="/contact"              element={<ContactPage />} />
              <Route path="/terms-of-service"     element={<TermsOfService />} />
              <Route path="/medical-disclaimer"   element={<MedicalDisclaimerPage />} />
              <Route path="/affiliate-disclosure" element={<AffiliateDisclosurePage />} />
              <Route path="/privacy"              element={<PrivacyPage />} />

              {/* ── 404 catch-all ─────────────────────────────────────────── */}
              <Route path="*" element={<NotFoundPage />} />

            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;