---
title: "Building DCO and DOOH Templates on My Own Framework"
slug: "dco-and-dooh-templates"
description: "After six practice templates, I turned what I'd learned into two production templates: one for dynamic creative and one for digital billboards."
image: ./images/dco-and-dooh-templates.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Ad Tech", "Banners"]
---

Practice templates are good for learning one idea at a time. But they aren't what you'd actually hand to a team on a real campaign. Once I'd finished my six programmatic practice templates, the question was which of them would get used in a real job. The answer was two: a DCO (Dynamic Creative Optimization) template for served banners, and a DOOH (Digital Out-of-Home) template for screens like digital billboards.

Like the practice templates, I built these with Claude, and I made the calls on structure and what stayed in.

## Splitting the files

Both templates are split by job:

- `feed.js` handles the data: fetching it, checking it, formatting it.
- `main.js` handles layout, animation, and my dev tools.
- `enablers.js` handles the ad platform's click tracking. That file is DCO only.

Everything uses plain script tags and shared globals, not ES modules. That keeps it simple and fits the rest of my framework.

## Picking the right starting point

The first suggestion for the DOOH template was to copy the DCO one and adapt it. I didn't think that was right. I already had a practice template built to scale to any screen size, and that was the real foundation for a billboard. DOOH became a 1920×1080 build on top of that one.

## No clicks, no click file

A billboard has no clicks, so `enablers.js` was dropped from DOOH entirely.

I also wanted to drop `hit`, the transparent click layer on top of every banner I build. It does nothing on a screen nobody can click. But it turned out my debug tool reads `hit`'s width when it starts up, so removing it would break my own tooling. It stayed, purely for the debugger.

## The dev tools stay

There was a point where it was suggested I strip the scrubber and debug logging out of the templates to keep them lean. I said no. Those tools are how I work. I use them on every banner to check timing and catch problems. They come out at final delivery and not before.

## A bug from a comment pass

During one round of adding comments to the code, a function got duplicated and the main data-loading function, `feed.load`, got deleted completely. I caught it because the console threw an error when I opened the banner. It was a quick fix, but it's a good reminder to test after every change, even ones that are supposedly only comments.

## Tightening it up

Once both templates worked, I went through them with the same five questions every time. Is it smaller? Is it modern JavaScript? Is it faster? Is it more efficient? Does it still work exactly the same?

That last question killed a few ideas. One suggestion was to use `createImageBitmap` for faster image handling. It might have been faster on its own, but it couldn't use my framework's image cache, so it would have made the template work against the framework instead of with it. It didn't go in.

After that, I did my own comment pass on both files, going block by block so I could explain every part in plain English.

## Where they stand

These are templates, built and tested on my own machine. They aren't years of campaign experience, and I'm not going to claim they are. But they're real working builds on the framework I've used for my whole career, and they're the starting point for any dynamic or billboard work I take on next.
