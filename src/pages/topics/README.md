# Pattern topic articles

Drop Pattern #1 article `.tsx` files in this directory. Each article must export
`topicMeta: TopicArticleMeta` (not `blogMeta`) with:

- `category: 'natural-ways'`
- `path: '/topics/<slug>'`
- `image` and, when a smaller listing image is available, `thumbnail`

Pattern article components must pass `category="pattern-general"` to `ArticleLayout`;
do not pass generated Target or Audience values as the disclaimer category.

Register every article with an explicit static route in `src/App.tsx`, for example
`<Route path="/topics/<slug>" element={<YourTopicArticle />} />`. Do not add a
dynamic `/topics/:slug` route, `blogMeta`, blog cross-links, or primary-nav links
as part of this scaffold.

> **Publication warning:** `isPublished: false` only changes how the card looks on
> `/topics` — it does **NOT** take the route offline. If you register a route in
> `App.tsx` before the article is ready to be public, it is fully live and reachable
> at its direct URL (and will be indexed in the sitemap) regardless of this flag.
> **Do not register the route until the article is actually ready to publish.**
> Route registration, not `isPublished`, controls reachability.
