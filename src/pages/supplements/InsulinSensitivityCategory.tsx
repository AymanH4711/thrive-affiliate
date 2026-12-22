import { Activity } from 'lucide-react';
import ComingSoonCategory from '@/components/supplements/ComingSoonCategory';

// Was showing a placeholder Alpha-Lipoic Acid product (not a real Digistore24
// offer, placeholder Amazon link, invented rating) — replaced with an honest
// coming-soon state. Original content archived at:
// src/pages/supplements/_archived/InsulinSensitivityCategory.archived.tsx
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
export default function InsulinSensitivityCategory() {
  return (
    <ComingSoonCategory
      categoryId="insulin-sensitivity"
      name="Insulin Sensitivity Supplements"
      shortName="Insulin Sensitivity"
      description="Specialized nutrients designed to improve cellular insulin response and metabolic efficiency."
      colorClass="purple"
      icon={Activity}
      url="/supplements/insulin-sensitivity"
    />
  );
}
