---
title: "Learning Astro, TypeScript, and SASS to Rebuild My Portfolio"
slug: "rebuilding-my-portfolio-in-astro"
description: "Three tools I'd never touched before November, and the portfolio I rebuilt with them. Including the error this blog threw at me the first time I ran it."
image: ./images/rebuilding-my-portfolio-in-astro.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Astro", "Workflow"]
---

Before November, I had never written a line of Astro, TypeScript, or SASS. Then a job posting listed all three, and I decided it was time.

## Astro first

I started with a crash-course project, a small book site called book-bites. It covered the basics: layouts and slots, typed props, content collections, dynamic routes, and dropping a React component into a page as an interactive island. Some pages render ahead of time and some render on demand.

Astro sends plain HTML by default and only adds JavaScript where you ask for it. Coming from banners, where every kilobyte counts, that approach is familiar.

## Then TypeScript

I finished a TypeScript basics crash course on November 18. I'm not going to pretend I'm fluent. But I understand types, interfaces, and why a typed prop catches mistakes before the browser does. That turned out to matter sooner than I expected.

## Then SASS

SASS was the quickest of the three. It's CSS with variables, nesting, and mixins, which are reusable chunks of styles. I've written plain CSS by hand for years, so most of it built on what I already knew.

I'd also planned to learn Svelte, then dropped it.

## The rebuild

After the crash course, I moved on to a longer Astro course that builds a full portfolio in Astro and TypeScript. I'm using it to rebuild my own site, which was built in React before. This blog is part of that rebuild.

## The error that proved the point

The first time I added my posts to this blog and ran the dev server, it failed. Astro stopped and told me exactly which file was wrong and why: the description was longer than 160 characters.

That limit is a rule in the blog's content collection schema. Every post has to match it, or the site won't build. Three of my posts were over. Once they were trimmed, it ran.

It was a small thing. But it's exactly what the TypeScript and schema lessons were about. The mistake got caught on my machine, with the file name and the field, before anyone ever saw a broken page.

## Where it stands

All three of these come from tutorials and my own projects, not professional work, and I describe them that way. But they're not just on a list anymore. I've built something with them, and it's what you're reading right now.
