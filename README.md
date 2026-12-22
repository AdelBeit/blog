# Adele's Blog

The source of [blog.adelbeit.com](https://blog.adelbeit.com), built with Astro and hosted on Vercel.

## Develop

Node 24 and Yarn 4 are required.

```bash
yarn install
yarn dev        # local dev server
yarn build      # production build into dist/
yarn preview    # serve the production build
yarn typecheck  # Astro and TypeScript checks
```

## Write a post

Add a Markdown file to `_posts/`. Its file name becomes the URL, `/posts/<file-name>`.

```yaml
---
title: "Post title"
date: "2026-01-01T12:00:00.000Z"
author:
  name: "Adele Beitvashahi"
  picture: "/assets/author.png"
tags: "one, two, three"
---
```

Optional front matter: `excerpt`, `coverImage`, `ogImage`, and `hiddenFields: "title"` to hide the big title heading on a post that has its own.
