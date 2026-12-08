---
title: "Directing AI to Build Portfolio Pieces"
slug: "directing-ai-to-build-portfolio-pieces"
description: "Some pieces in my portfolio were coded by Claude, based on my direction. I'm upfront about which ones, and about what my part actually was."
image: ./images/directing-ai-to-build-portfolio-pieces.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["AI", "Workflow"]
---

A few of the pieces in my portfolio were coded by Claude, not by me. I want to be clear about that, because I don't think it's something to hide. I also want to be clear about what my part was, because "AI built it" isn't the whole story either.

## Why I did it

In October and November I was job hunting full-time and learning new tools. My portfolio had gaps for the roles I was applying to, and I didn't have time to build every piece myself. So for a few of them, I decided what to build, set the requirements, and had Claude write the code.

## What got built that way

**Orrin Strata.** A launch page for a fictional electric car brand, in vanilla HTML, CSS, and JavaScript with GSAP's ScrollTrigger, SplitText, and DrawSVG plugins. I wanted it to back up my applications for web and marketing front-end roles. I supplied the car artwork as an SVG. Then came the revisions: animated icons on the feature cards, a layout bug on wide screens, empty space between sections that had to go.

**Campaign QA Preflight.** A tool that checks a banner package against a mock insertion order, the way an ad ops team would before a campaign goes live. It runs ten checks, including file weight, dimensions, the backup image, the clickTag, and any outside network calls, then exports a trafficking sheet. We started building it together step by step. When I ran out of time, I asked Claude to finish it.

**A DCO banner set.** A 300×250 template driven by an eight-row data feed, with versions for different cities and audience segments, plus a preview page showing every variant next to the data behind it.

**A scrollable banner.** A 300×250 that you scroll through inside the ad itself, with scenes that play as you go.

## What my part was

Knowing what to ask for is most of it. I know what an insertion order needs to check because I've spent ten years building banners that had to pass those checks. I know what a DCO feed looks like and what a clickTag is supposed to do. Without that, I wouldn't have known what to ask for, or whether the result was right.

Catching what's wrong is the rest. The first version of the scrollable banner watched the page scroll, which is how you'd normally do it. That's not what I meant. I wanted the banner itself to scroll, so a person scrolling over the ad moves through its scenes. It had to be rebuilt around that.

## How I talk about it

In my portfolio, I mark these pieces as built with Claude based on my direction. Everything else, the banners from my agency years, my framework, the React apps I worked through step by step, I describe for what it is too.

I think being able to direct AI well is a real skill now, and I'd rather show it honestly than pass the code off as mine. If you're hiring me, you should know exactly what I can do by hand and what I can get done with the right tools.
