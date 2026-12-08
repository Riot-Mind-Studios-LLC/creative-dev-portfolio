---
title: "Building My Own GreenSock Framework, From Droga5 to GSAP 3"
slug: "building-my-own-gsap-framework"
description: "How a few reusable animation helpers became the custom framework I've built banners on for 10+ years, and what it took to rebuild it for GSAP 3."
image: ./images/building-my-own-gsap-framework.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Banners", "GSAP", "Workflow"]
---

## Introduction

Every banner developer ends up writing the same code over and over: create the elements, preload the images, build a timeline, wire the click, debug the timing. Early in my career I decided to stop rewriting that code for every banner. The result is the framework I've built nearly every banner on since.

## Where It Started

I built the first version at Droga5, on GreenSock's TweenMax and TimelineMax. It started as a set of reusable animation methods so I could move faster from comp to finished banner. At Bannerboy I kept refining it, and by my years at Merkley + Partners it was what let me build up to 50 banners a week.

## How It's Built

The framework has three core files that never change from banner to banner:

- **machine.js**: the element factory, a timeline wrapper, and shared utilities.
- **deBug.js**: console reporting and the loader for my scrubber tool.
- **machine_scrubber.js**: an interactive timeline scrubber, so I can drag through an animation and check timing frame by frame.

For each new banner, only two files change: `index.html` and `main.js`. Everything else is locked. That split is what makes high volume possible. When the core is stable, each banner is just layout and timing.

The debug tools stay in my working files on purpose. They're part of how I build, so I only strip them out at final delivery.

## Rebuilding It for GSAP 3

GreenSock moved on from TweenMax and TimelineMax years ago, and my framework needed to catch up. In May 2026 I rebuilt it on GSAP 3 and modern JavaScript, using Claude as a coding partner for the migration.

The rebuild covered all three core files. Two full audit passes turned up 32 issues, and all of them were fixed. A few of the decisions:

- **A timeline wrapper with positioning modes.** It wraps `gsap.timeline()` with chainable modes (offset, chain, end, absolute, and lock), so I can place animations relative to each other without counting seconds by hand.
- **Fast position lookups.** Instead of sorting the timeline to find the last animation, the wrapper tracks the tail directly. That keeps it fast even when animations stack up.
- **Globals for the debug tools.** Three variables stay global so the debugger and scrubber can reach them from the console.
- **A strict load order:** platform enabler, then GSAP, then the framework, then plugins, then `main.js`, then the platform init.

## New Templates

With the core rebuilt, I made three production templates on top of it:

- **Master template:** a multi-frame fade animation with a pulsing call-to-action on hover.
- **Slideshow template:** sliding backgrounds where the text and background move together.
- **Horizontal expandable:** a 300×250 that expands to 600×250. Banners run inside iframes, so moving the container wasn't an option. The fix was to keep the container at full width and reveal it with `clipPath: inset()`, with one setting that controls whether it expands left or right.

I also replaced my old markdown notes with a browser-based reference page that has search, filters, and collapsible sections for every method.

## Why It Matters

A framework like this is the difference between building banners and producing them. It took me from one-off builds to consistent, high-volume output, and it's the same foundation I've since used to build programmatic, DCO, and DOOH templates.
