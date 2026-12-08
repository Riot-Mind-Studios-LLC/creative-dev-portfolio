---
title: "What 50 Banners a Week Actually Looks Like"
slug: "fifty-banners-a-week"
description: "A walkthrough of the production workflow behind building up to 50 animated HTML5 banners a week across multiple campaigns."
image: ./images/fifty-banners-a-week.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Banners", "Workflow"]
---

## Introduction

At Merkley + Partners, my busiest weeks meant building up to 50 animated HTML5 banners across three or four campaigns at the same time. Here's what the work actually involves and how it stays manageable.

## Why the Number Gets So High

A single campaign is never a single banner. One concept gets built in every IAB size the media plan calls for, like 300×250, 160×600, 300×600, 728×90, and 970×250. Multiply that by a few messages or versions, then by a few campaigns running at once, and the count climbs fast.

## The Workflow

Every banner goes through the same steps:

1. **Start from the comp.** The designer's file is the target. My job is to rebuild it in code so it looks and moves the way the creative team intended.
2. **Prepare the assets.** I export images at retina resolution from Photoshop and Illustrator, then optimize them for the web. Every kilobyte counts against the file-size limit.
3. **Build in code.** I build each banner in VS Code on my custom GreenSock framework, which handles element creation, preloading, and the timeline. For each banner I only write the layout and the animation.
4. **Debug the timing.** My scrubber tool lets me drag through the timeline and check every frame. Then I test in every browser.
5. **Package to spec.** Each banner ships with a clickTag, a backup image, and files that meet the publisher's and ad server's requirements.
6. **Stage, review, deliver.** Banners go up on a staging site for review, move through QA and approvals, and get delivered once they're signed off.

## What Makes Volume Possible

**A stable framework.** The core framework files never change. Each new banner only needs its own HTML and JavaScript, so I'm never rebuilding the basics.

**Building one size, then adapting.** Once the first size is right, the rest are mostly layout and timing adjustments, not new builds.

**Tools that save review time.** A staging site where everyone sees the same versions, statuses, and files cuts down on back-and-forth.

**Clear communication with the team.** Most of my work ran through producers and account teams. Keeping them updated on what was in progress, in review, or ready was as much a part of the job as the code.

## What Volume Teaches You

Building at this pace makes you strict about consistency. Naming, file structure, asset prep, and QA all have to be the same every time, because with 50 banners in motion there's no room to remember which one was done differently. That discipline is what I bring to every project now, including the ones that have nothing to do with banners.
