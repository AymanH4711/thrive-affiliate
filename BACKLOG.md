# Backlog

## Serve route-specific metadata in prerendered blog HTML

**Type:** Site-wide architecture enhancement  
**Status:** Future

The initial HTML response currently contains generic title and description metadata; article-specific metadata is applied after the React application runs. Social preview crawlers and non-JavaScript clients may therefore receive generic metadata.

Evaluate a site-wide approach, such as Vite static generation or prerendering, Cloudflare Pages Functions or edge rendering, or build-time metadata injection into the document head. Keep this separate from article-level changes.

**Acceptance criteria**

- Blog routes return route-specific title, meta description, canonical URL, and Open Graph/Twitter metadata in the initial HTML.
- Metadata remains consistent with the client-rendered page.
- The solution is implemented at the site architecture level rather than as a one-off article workaround.