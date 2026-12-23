// src/pages/NotFoundPage.tsx
import { Link } from 'react-router-dom';
import { SEO } from '@/components/seo/SEO';

const suggestions = [
  { to: '/prediabetes-support', label: 'Prediabetes support' },
  { to: '/prediabetes-diet', label: 'Prediabetes diet guide' },
  { to: '/glucose-monitoring-tools', label: 'Glucose monitoring' },
  { to: '/contact', label: 'Contact us' },
];

const NotFoundPage = () => (
  <>
    <SEO
      title="Page Not Found | ThriveHealth360"
      description="We couldn't find the page you were looking for."
      schemaType="WebPage"
      noindex
    />
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <p className="text-emerald-700 font-bold mb-2">404</p>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">We couldn't find that page</h1>
      <p className="text-gray-600 mb-8">
        The link may be old or mistyped. Try the blog, or one of these popular pages.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <Link to="/blog" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Browse all articles
        </Link>
        <Link to="/" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold px-6 py-3 rounded-lg transition-colors">
          Go to the home page
        </Link>
      </div>
      <ul className="space-y-2">
        {suggestions.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="text-emerald-700 underline hover:text-emerald-800">{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  </>
);

export default NotFoundPage;
