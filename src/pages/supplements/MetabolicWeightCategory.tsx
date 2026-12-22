import { Zap } from 'lucide-react';
import ComingSoonCategory from '@/components/supplements/ComingSoonCategory';

// Was showing placeholder Green Tea Extract and Magnesium Glycinate products
// (neither a real Digistore24 offer, placeholder Amazon links, invented
// ratings) — replaced with an honest coming-soon state. Original content
// archived at: src/pages/supplements/_archived/MetabolicWeightCategory.archived.tsx
//
// STANDING PROCESS before adding a product card to this category page:
// When a new blog article promotes a supplement with a real affiliate link,
// check whether that product has been through the vetting pipeline (see
// product-vetting records) before adding a matching CTA card to its category
// page. Do not add a card automatically just because a blog article mentions
// a product — verify brand name, affiliate link, and vetting status
// (PASS/REVIEW/AVOID) match between the article and the card first, since a
// mismatch or an AVOID-flagged product has reached the shop page before
// without this check.
export default function MetabolicWeightCategory() {
  return (
    <ComingSoonCategory
      categoryId="metabolic-weight"
      name="Metabolic & Weight Support Supplements"
      shortName="Metabolic & Weight"
      description="Evidence-based supplements studied for their potential to support metabolic health, healthy weight management, and sustained energy levels."
      colorClass="blue"
      icon={Zap}
      url="/supplements/metabolic-weight"
    />
  );
}
