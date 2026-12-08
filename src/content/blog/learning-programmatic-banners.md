---
title: "Learning Programmatic Banners in Six Templates"
slug: "learning-programmatic-banners"
description: "Every banner I'd ever built used static content. To learn banners that pull live data, I built six practice templates, each one adding a single new idea."
image: ./images/learning-programmatic-banners.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Ad Tech", "Banners"]
---

In September I was preparing for an interview with an in-house ad team whose banners were programmatic. They pulled live data from APIs, and some of them ran on billboard-sized screens. In ten years of building banners, I'd never done that. Every banner I'd shipped had its copy and images baked in before it went live.

I had a few weeks. So I set up a practice project on my own GSAP framework and worked through it with Claude as a tutor, one template at a time. Each template added exactly one new idea. I tested every one before moving on, and once one was done, I froze it and added notes at the top explaining what it does.

## 1. The basic pattern

The first template was a weather banner using the Open-Meteo API, text only. It set up the pattern everything else follows: fetch the data, format it, put it in the banner, then start the animation.

The part that mattered most was what happens when the data doesn't show up. A banner can't sit there blank. So there's a timeout, and if the fetch takes too long or fails, the banner falls back to default copy and plays anyway.

## 2. Icons

Next, weather icons. The API returns numeric weather codes, and there are a lot of them. I grouped them into a handful of buckets and mapped each bucket to a self-hosted SVG icon.

## 3. Doing two things at once

In the first two, the banner fetched the data, then loaded the images, one after the other. In the third, I used `Promise.all` to run both at the same time. I checked the network timeline with a cleared cache to make sure they really overlapped. On a banner, every bit of load time counts.

## 4. When the data tells you what to load

This one was a product feed from DummyJSON. The difference here is that the image URL comes from the feed itself, so I can't preload it in advance. I don't know which image I need until the data arrives. That meant a two-step gate: wait for the data, then load the image it points to, and only then start the animation.

This template also exposed a bug in how I was checking whether images had loaded. That deserves its own post.

## 5. One build, any screen size

For billboards, I built a version that scales to fit any screen using `transform: scale()`. The key thing I learned: scaling changes size, not shape. A 16:9 build scaled up is still 16:9. If a screen has a different aspect ratio, it needs its own build.

## 6. Copy from a JSON file

The last one moved all the copy into a local JSON file, the way platforms like Flashtalking handle copy decks. It also used self-hosted fonts with `document.fonts.load()`, so the animation doesn't start until the font is ready. Otherwise you get a flash of the fallback font, or no text at all.

## Something I got corrected on

Early on, I was told that `fetch` never works when you open a file directly from your computer with `file://`. That's not quite right, and I pushed back on it. Fetching a remote API that allows any origin works fine. What gets blocked is fetching other local files. Small detail, but it changes how you test.

## Where it went from there

After the six templates, I put every pattern and gotcha into one cheatsheet. Then I built two production templates from them, one for dynamic creative and one for digital billboards. That's the next post.

I'm not going to pretend a few weeks of templates makes me a programmatic specialist. Hand-built animated banners are still my specialty. But I now understand how these banners work from the inside, and I have working templates on my own framework to build from.
