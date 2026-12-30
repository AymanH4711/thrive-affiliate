import { Link } from 'react-router-dom';
import { Clock, Lock } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import type { TopicArticleMeta, TopicCategoryKey } from '../data/types';

// This glob is intentionally separate from BlogPage.tsx. Pattern articles live
// under src/pages/topics and export topicMeta, never blogMeta, so they cannot
// leak into the editorial blog listing.
const topicModules = import.meta.glob<{ topicMeta?: TopicArticleMeta }>(
  './topics/**/*.tsx',
  { eager: true }
);

const discoveredTopics: TopicArticleMeta[] = Object.values(topicModules)
  .map((mod) => mod.topicMeta)
  .filter((meta): meta is TopicArticleMeta => Boolean(meta));

// Only the first pattern is scaffolded. Add future pattern categories here
// when their templates are introduced; do not add the other templates now.
const PATTERN_CATEGORIES: ReadonlyArray<{
  id: TopicCategoryKey;
  title: string;
  description: string;
}> = [
  {
    id: 'natural-ways',
    title: 'Natural Ways',
    description: 'Topics to browse: Pattern #1 guides organized by action, target, and audience.',
  },
];

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>): void => {
  e.currentTarget.src =
    'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 480%22%3E%3Crect fill=%22%23d1fae5%22 width=%22800%22 height=%22480%22/%3E%3C/svg%3E';
};

const TopicsPage = (): JSX.Element => {
  return (
    <>
      <SEO
        title="Topics to Browse | ThriveHealth360"
        description="Browse pattern-generated topics about natural approaches to blood sugar and prediabetes."
        keywords="blood sugar topics, prediabetes topics, natural ways, pattern guides"
        image="/images/og-default.png"
        url="/topics"
      />

      <div className="min-h-screen">
        <section className="bg-gradient-to-br from-teal-600 to-emerald-700 py-16 md:py-20">
          <div className="container mx-auto px-6 lg:px-8 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Topics to Browse</h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-teal-100">
              Pattern-generated guides, organized by topic rather than editorial blog category.
            </p>
          </div>
        </section>

        <div className="bg-amber-50 border-b-2 border-amber-200 py-4">
          <div className="container mx-auto px-6 lg:px-8">
            <p className="text-sm text-amber-800 leading-relaxed max-w-4xl mx-auto">
              <strong>Medical Disclaimer:</strong> These topics are for general educational and
              informational purposes only and are not a substitute for professional medical advice,
              diagnosis, or treatment. Always consult a qualified healthcare provider before changing
              your diet, medications, exercise, or supplement regimen.{' '}
              <Link to="/medical-disclaimer" className="underline font-semibold hover:text-amber-900">
                Full Medical Disclaimer &rarr;
              </Link>
            </p>
          </div>
        </div>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Topics</h2>
              <p className="text-gray-600">Topics to browse, organized by pattern.</p>
            </div>

            <div className="flex flex-wrap gap-3 mb-12" aria-label="Topic categories">
              {PATTERN_CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 text-sm font-semibold rounded-full hover:bg-emerald-200 transition-colors"
                >
                  {category.title} topics
                </a>
              ))}
            </div>

            <div className="space-y-16">
              {PATTERN_CATEGORIES.map((category) => {
                const topics = discoveredTopics.filter((topic) => topic.category === category.id);
                return (
                  <div key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`}>
                    <div className="mb-8">
                      <h3 id={`${category.id}-heading`} className="text-2xl font-bold text-gray-900 mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-600">{category.description}</p>
                    </div>

                    {topics.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {topics.slice(0, 3).map((topic) => {
                          const isPublished = topic.isPublished ?? true;
                          return (
                            <Card
                              key={topic.path}
                              className="hover:shadow-lg transition overflow-hidden flex flex-col border-t-4 border-t-emerald-500"
                            >
                              <div className="h-48 rounded-lg mb-4 overflow-hidden flex-shrink-0 bg-emerald-100 relative">
                                <img
                                  src={topic.thumbnail ?? topic.image}
                                  alt={topic.title}
                                  className="w-full h-full object-cover"
                                  width={400}
                                  height={192}
                                  loading="lazy"
                                  onError={handleImageError}
                                />
                                {!isPublished && (
                                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <div className="text-white text-center">
                                      <Lock className="w-8 h-8 mx-auto mb-2" aria-hidden="true" />
                                      <p className="text-sm font-semibold">Coming Soon</p>
                                    </div>
                                  </div>
                                )}
                              </div>

                              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full mb-3 w-fit">
                                Pattern topic
                              </span>
                              <h4 className="text-lg font-semibold text-gray-900 mb-2">{topic.title}</h4>
                              <p className="text-sm text-gray-600 mb-4 leading-relaxed flex-grow">
                                {topic.excerpt}
                              </p>
                              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <span className="text-xs text-gray-500 flex items-center">
                                  <Clock className="w-4 h-4 mr-1" aria-hidden="true" />
                                  {topic.readTime}
                                </span>
                                <Button
                                  variant="ghost"
                                  href={topic.path}
                                  disabled={!isPublished}
                                  className={!isPublished ? 'opacity-50 cursor-not-allowed' : ''}
                                >
                                  {isPublished ? 'Read More' : 'Coming Soon'}
                                </Button>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-gray-600 bg-white border border-gray-200 rounded-lg p-6">
                        No topics published yet. Topics to browse will appear here soon.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default TopicsPage;
