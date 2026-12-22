# Adele's Blog

The source of [blog.adelbeit.com](https://blog.adelbeit.com).

## Why Astro

The blog started as the Next.js blog starter. It rendered posts with `remark-html`, which strips raw HTML, so tags like `<mark>` and `<center>` never showed. It also had no code highlighting and no way to use components in a post. Astro covers what I needed with fewer dependencies:

- Markdown with tables, footnotes and raw HTML kept, plus Shiki code highlighting, built in.
- Content collections with a schema, so a post with missing or invalid front matter fails the build.
- No JavaScript sent to readers by default. React still works for the few interactive pieces.

Considered and dropped:

- Staying on Next.js with `react-markdown` or unified plugins (`remark-gfm`, `rehype-raw`, `rehype-pretty-code` with Shiki).
- MDX.
- A Zod check on the front matter.
- Velite.

## Checks

Every pull request is typechecked and built by CI, and checked with Lighthouse for performance regressions.
