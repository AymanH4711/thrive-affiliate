// src/components/SEO.tsx
// Enhanced: Now includes medical schema markup for YMYL content
import React from 'react';
import { useAuthorityPack } from "../../hooks/useAuthorityPack";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  /** Pixel dimensions of the Open Graph image. Defaults preserve the legacy
      1200×630 assumption for existing call sites. */
  imageWidth?: number;
  imageHeight?: number;
  url?: string;
  type?: string;
  author?: string;
  /** Optional job title; when supplied, the schema author is a Person instead of an Organization. */
  authorJobTitle?: string;
  /** Optional author profile URL or site-relative path for the Person schema. */
  authorUrl?: string;
  /** Optional schema.org contributor object(s). */
  contributor?: object;
  /** Optional schema.org dateModified; never defaults to today's date. */
  dateModified?: string;
  /** Optional schema.org lastReviewed date; emitted only when explicitly supplied. */
  lastReviewed?: string;
  /** Optional reference URLs for the schema.org `citation` array. */
  citationUrls?: string[];
  schema?: object;
  // NEW: Medical/Authority props
  pillarId?: string;
  articleType?: 'educational' | 'product-review' | 'comparison' | 'how-to';
  lastUpdated?: string;
  /** Only set true when a real, named reviewer exists — see reviewedByName.
      Defaults to false: no page claims medical review unless one actually happened. */
  medicallyReviewed?: boolean;
  /** Required to actually emit a reviewedBy claim — the real name of the person
      or organization that reviewed the content. There is no fallback value;
      if this is missing, no reviewedBy field is emitted even if
      medicallyReviewed is true, because a claim with no named reviewer behind
      it is the fabricated-credential problem this is meant to prevent. */
  reviewedByName?: string;
  /** A DISTINCT, weaker claim from medicallyReviewed: editorial fact-checking
      against sources (PubMed, CrossRef, etc.), not clinical review by a
      medical professional. Set true only alongside factCheckedBy and
      factCheckedDate — same no-fallback rule as medicallyReviewed applies. */
  factChecked?: boolean;
  /** Real name of the person/team who fact-checked the content, e.g.
      "ThriveHealth360 Team". No default — an unnamed fact-checker isn't
      emitted. */
  factCheckedBy?: string;
  /** Real date the fact-check happened. No fallback to today's date. */
  factCheckedDate?: string;
  /** Names of reference databases/sources actually used, e.g.
      ["PubMed", "CrossRef"]. Purely descriptive — not a schema.org-standard
      property, emitted as additionalProperty so it costs nothing if a
      consumer ignores it. */
  sourcesVerified?: string[];
  /** Overrides the schema.org @type of the generated JSON-LD. Defaults to
      'MedicalWebPage' to match every existing call site. Non-article pages
      (About, Contact, Home) should pass 'AboutPage' / 'WebPage' / etc. —
      claiming MedicalWebPage on a page with no medical content is itself a
      small accuracy problem, separate from the reviewedBy issue. */
  schemaType?: string;
  /** Keep placeholder and error pages out of search results. */
  noindex?: boolean;
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large';

/** What the build step needs to write a page's own tags into its HTML file. */
export interface CollectedSEO {
  title: string;
  description: string;
  canonical: string | null;
  robots: string;
  type: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  author: string;
  schema: object;
}

declare global {
  // Set only by scripts/inject-route-meta.mjs while it renders pages in Node.
  var __collectSEO: ((seo: CollectedSEO) => void) | undefined;
}

/**
 * SEO Component for managing meta tags across all pages
 * 
 * ✅ ENHANCED: Now includes medical schema markup for YMYL content
 * ✅ Integrates authority packs for E-E-A-T signals
 * 
 * Usage:
 * <SEO
 *   title="Berberine vs Metformin | Thrive"
 *   description="Science-backed comparison..."
 *   keywords="berberine, metformin, blood sugar"
 *   image="/images/og-default.png"
 *   url="/blog/berberine-vs-metformin"
 *   pillarId="insulin-resistance"
 *   articleType="comparison"
 *   // Only set when a real clinician actually reviewed this page:
 *   medicallyReviewed={true}
 *   reviewedByName="Jane Doe, RD"
 *   // Independent, weaker claim — editorial fact-checking against sources,
 *   // not clinical review. Use this instead when there's no clinician:
 *   factChecked={true}
 *   factCheckedBy="ThriveHealth360 Team"
 *   factCheckedDate="2026-09-13"
 *   sourcesVerified={["PubMed", "CrossRef"]}
 * />
 */
export function SEO({
  title,
  description,
  keywords,
  image,
  imageWidth = 1200,
  imageHeight = 630,
  url,
  type,
  author = 'ThriveHealth360',
  authorJobTitle,
  authorUrl,
  contributor,
  dateModified,
  lastReviewed,
  citationUrls,
  schema,
  // NEW parameters
  pillarId,
  articleType = 'educational',
  lastUpdated,
  medicallyReviewed = false,
  reviewedByName,
  factChecked = false,
  factCheckedBy,
  factCheckedDate,
  sourcesVerified,
  schemaType = 'MedicalWebPage',
  noindex = false
}: SEOProps) {

  // Always call the hook (Rules of Hooks) — useAuthorityPack must handle an
  // undefined pillarId internally rather than this component deciding
  // whether to call it at all.
  const authorityPack = useAuthorityPack(pillarId);

  // Base site configuration
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://thrivehealth360.org';
  const defaultOgImage = '/images/og-default.png';

  // Build full URLs
  const siteBaseUrl = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  const currentPath = typeof window === 'undefined' ? '/' : window.location.pathname;
  const fullUrl = new URL(url ?? currentPath, siteBaseUrl).toString();
  const ogType = type ?? (new URL(fullUrl).pathname.startsWith('/blog/') ? 'article' : 'website');
  const robots = noindex ? 'noindex, follow' : INDEX_ROBOTS;
  const imageUrl = new URL(image ?? defaultOgImage, siteBaseUrl).toString();

  // Validate meta description length
  if (import.meta.env.DEV && description.length > 160) {
    console.warn(`⚠️ SEO: Meta description is ${description.length} chars. Keep it under 160 chars.`);
  }

  // Validate title length
  if (import.meta.env.DEV && title.length > 60) {
    console.warn(`⚠️ SEO: Title is ${title.length} chars. Keep it under 60 chars.`);
  }

  // Generate Medical Schema Markup
  const generateMedicalSchema = React.useCallback(() => {
    const authorProfileUrl = authorUrl
      ? new URL(authorUrl, siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).toString()
      : siteUrl;
    const baseSchema = {
      "@context": "https://schema.org",
      "@type": schemaType,
      name: title,
      description: description,
      url: fullUrl,
      image: imageUrl,
      author: authorJobTitle
        ? {
            "@type": "Person",
            name: author,
            jobTitle: authorJobTitle,
            url: authorProfileUrl
          }
        : {
            "@type": "Organization",
            name: author,
            url: siteUrl
          },
      publisher: {
        "@type": "Organization",
        name: "ThriveHealth360",
        url: siteUrl
      }
    };

    if (citationUrls && citationUrls.length > 0) {
      Object.assign(baseSchema, { citation: citationUrls });
    }

    if (contributor) {
      Object.assign(baseSchema, { contributor });
    }

    if (dateModified) {
      Object.assign(baseSchema, { dateModified });
    }

    if (lastReviewed) {
      Object.assign(baseSchema, { lastReviewed });
    }

    // Add review info ONLY when both a real reviewer name and a real review
    // date were explicitly passed in. No fallback organization name and no
    // fallback to today's date — an unnamed or dated-by-default "review" is
    // exactly the fabricated-credential signal Google's quality systems (and
    // human YMYL raters) are checking for.
    if (medicallyReviewed && reviewedByName && lastUpdated) {
      Object.assign(baseSchema, {
        lastReviewed: lastUpdated,
        reviewedBy: {
          "@type": "Organization",
          name: reviewedByName
        }
      });
    } else if (medicallyReviewed) {
      console.warn(
        '⚠️ SEO: medicallyReviewed is true but reviewedByName and/or lastUpdated ' +
        'is missing — skipping the reviewedBy/lastReviewed schema fields rather ' +
        'than emitting a fabricated reviewer or date.'
      );
    }

    // Separate, weaker claim: editorial fact-checking against reference
    // sources, not clinical review. Only emitted when a real fact-checker
    // name and real date are both provided — same reasoning as above.
    // Uses `editor` + `dateModified`, standard CreativeWork properties that
    // don't carry a "reviewed by a medical professional" implication the way
    // reviewedBy/lastReviewed do on a MedicalWebPage.
    if (factChecked && factCheckedBy && factCheckedDate) {
      Object.assign(baseSchema, {
        editor: {
          "@type": "Organization",
          name: factCheckedBy
        },
        dateModified: factCheckedDate
      });

      if (sourcesVerified && sourcesVerified.length > 0) {
        const existingProps = (baseSchema as any).additionalProperty || [];
        Object.assign(baseSchema, {
          additionalProperty: [
            ...existingProps,
            {
              "@type": "PropertyValue",
              name: "factCheckSources",
              value: sourcesVerified.join(', ')
            }
          ]
        });
      }
    } else if (factChecked) {
      console.warn(
        '⚠️ SEO: factChecked is true but factCheckedBy and/or factCheckedDate ' +
        'is missing — skipping the fact-check schema fields rather than ' +
        'emitting an unnamed or undated claim.'
      );
    }

    // Add authority pack data if available
    if (authorityPack) {
      // Add semantic entities/vocabulary
      Object.assign(baseSchema, {
        mentions: authorityPack.entities.map((entity) => ({
          "@type": "MedicalEntity",
          name: entity
        })),
        // Add clinical references
        references: authorityPack.citations.map((citation) => ({
          "@type": "ScholarlyArticle",
          headline: citation.title,
          url: citation.url,
          datePublished: String(citation.year)
        }))
      });
    }

    return baseSchema;
  }, [
    schemaType,
    title,
    description,
    fullUrl,
    imageUrl,
    author,
    authorJobTitle,
    authorUrl,
    contributor,
    dateModified,
    lastReviewed,
    citationUrls,
    siteUrl,
    medicallyReviewed,
    reviewedByName,
    lastUpdated,
    factChecked,
    factCheckedBy,
    factCheckedDate,
    sourcesVerified,
    authorityPack
  ]);

  if (import.meta.env.SSR) {
    globalThis.__collectSEO?.({
      title,
      description,
      canonical: noindex ? null : fullUrl,
      robots,
      type: ogType,
      image: imageUrl,
      imageWidth,
      imageHeight,
      author,
      schema: schema || generateMedicalSchema()
    });
  }

  React.useEffect(() => {
    // Set page title
    document.title = title;

    // Set description meta tag
    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.setAttribute('name', 'description');
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.setAttribute('content', description);

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', robots);

    // Set keywords meta tag (if provided)
    if (keywords) {
      let keywordsMeta = document.querySelector('meta[name="keywords"]');
      if (!keywordsMeta) {
        keywordsMeta = document.createElement('meta');
        keywordsMeta.setAttribute('name', 'keywords');
        document.head.appendChild(keywordsMeta);
      }
      keywordsMeta.setAttribute('content', keywords);
    }

    // Set Open Graph tags
    const ogTags = [
      { property: 'og:type', content: ogType },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:width', content: String(imageWidth) },
      { property: 'og:image:height', content: String(imageHeight) },
      { property: 'og:url', content: fullUrl },
      { property: 'og:site_name', content: 'ThriveHealth360' },
      { property: 'og:locale', content: 'en_US' }
    ];

    ogTags.forEach(tag => {
      let meta = document.querySelector(`meta[property="${tag.property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', tag.property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', tag.content);
    });

    // Set Twitter Card tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl }
    ];

    twitterTags.forEach(tag => {
      let meta = document.querySelector(`meta[name="${tag.name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', tag.name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', tag.content);
    });

    // Set author meta tag
    let authorMeta = document.querySelector('meta[name="author"]');
    if (!authorMeta) {
      authorMeta = document.createElement('meta');
      authorMeta.setAttribute('name', 'author');
      document.head.appendChild(authorMeta);
    }
    authorMeta.setAttribute('content', author);

    // Set canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', fullUrl);
    }

    // Set page-level schema in its own script. Using the first
    // application/ld+json element would overwrite the global Organization
    // schema that is rendered in index.html.
    const finalSchema = schema || generateMedicalSchema();
    let schemaScript = document.querySelector<HTMLScriptElement>(
      'script[data-seo-page-schema="true"]'
    );
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.setAttribute('data-seo-page-schema', 'true');
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(finalSchema);

  }, [title, description, keywords, imageUrl, imageWidth, imageHeight, fullUrl, ogType, robots, noindex, author, pillarId, authorityPack, schema, medicallyReviewed, reviewedByName, lastUpdated, factChecked, factCheckedBy, factCheckedDate, sourcesVerified, schemaType, generateMedicalSchema]);

  return <></>;
}

export default SEO;