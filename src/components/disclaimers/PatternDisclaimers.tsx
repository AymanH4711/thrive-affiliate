import React from 'react';
import { AlertCircle } from 'lucide-react';

/** Compact medical disclaimer for programmatically generated pattern topics. */
export function PatternMedicalDisclaimerCompact() {
  return (
    <section className="bg-red-50 border-t border-b border-red-200 py-3">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex gap-3 items-start">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-red-800">
            <strong>Medical Disclaimer:</strong> Pattern-generated topics are for general educational
            and informational purposes only. They are not medical advice and are not a substitute for
            professional diagnosis or treatment. Natural actions and interventions may not be appropriate
            for everyone; consult a qualified healthcare provider before making changes, especially if you
            take medication or have a medical condition. Individual results may vary.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Compact affiliate disclosure for pattern topics that contain affiliate links. */
export function PatternAffiliateDisclaimerProductCompact() {
  return (
    <section className="bg-blue-50 border-t border-blue-200 py-3">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex gap-3 items-start">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-blue-800">
            <strong>Affiliate Disclosure:</strong> If this topic includes affiliate links, Thrive may
            earn a commission from qualifying purchases at no extra cost to you. Affiliate links do not
            determine the evidence or recommendations in this article.
          </p>
        </div>
      </div>
    </section>
  );
}
