---
title: "When Legal Copy Meets the Browser"
slug: "when-legal-copy-meets-the-browser"
description: "Pharma banners must match approved safety copy exactly, line breaks included. Browsers don't always cooperate."
image: ./images/when-legal-copy-meets-the-browser.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Case Study", "Banners"]
---

## Introduction

Some of the hardest banners I've built weren't hard because of the animation. They were hard because of the text. Pharmaceutical ads carry Important Safety Information (ISI), and that copy goes through legal review before it ever reaches a developer. Once it's approved, it has to appear exactly as approved.

## The Problem

On one pharmaceutical campaign, the ISI copy had to match the design file exactly, down to where each line broke. The breaks fell at specific words, and for legal reasons, those breaks were part of what had been approved.

The issue is that a design file and a browser don't render text the same way. A PSD lays out type one way. A browser lays it out based on its own font rendering, the available width, and how it handles spacing. The same words in the same font at the same size can still wrap differently. Text that broke in one place in the design could break somewhere else in the banner.

## Explaining It

This took several rounds with the account manager and the client. From their side, the request was simple: make it match. From my side, I had to explain why a browser can't reproduce a design file's text layout exactly, and why forcing it can make things worse.

The tricky part is that you can force breaks in code. But hard-coded breaks are fragile. If the browser renders the text even slightly wider or narrower than expected, a forced break can leave a single word stranded on its own line, or push the copy past the space it has. A fix that looks right in one browser can break in another.

## The Compromise

We landed on a compromise: the code wouldn't break, and the copy would render as close to the approved design as the browser allowed. That meant protecting the layout first and getting the line breaks as near to the original as I could without making the banner fragile.

## What I Took From It

**Explain the medium, not just the problem.** The client didn't need to understand CSS. They needed to understand that a browser isn't a design file, and why that matters for their copy.

**Protect what can't break.** In regulated work, a banner that breaks is worse than one that's slightly off from the design. Stable code had to come first.

**Compromise is part of the job.** Legal, the client, the account team, and the developer all had valid constraints. The right answer was the one that respected all of them, not the one that won the argument.
