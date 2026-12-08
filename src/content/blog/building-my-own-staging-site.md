---
title: "Why I Built My Own Staging Site for Client Review"
slug: "building-my-own-staging-site"
description: "How building my own staging tools made banner review and delivery faster, and what a good client review site needs."
image: ./images/building-my-own-staging-site.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Case Study", "Banners", "Workflow"]
---

## Introduction

Building banners is only half the job. The other half is getting them in front of the right people, collecting feedback, and delivering final files without anything getting lost. When you're managing dozens of banners across several campaigns, that second half can take as much time as the first. That's why I started building my own staging tools.

## The Problem With Review

Without a central place for review, banner feedback gets scattered. Links go out in emails, versions get mixed up, and someone always ends up reviewing an old file. When producers, account teams, and clients all need to see the same work, they need one place that shows the current version of everything.

## What I Built

At Bannerboy and again at Merkley + Partners, I built staging tools for client review, QA validation, and asset delivery. They gave producers, account teams, and clients one place to see the work, with:

- **Campaign details** alongside the banners.
- **Downloads** of the final files.
- **Validation links,** so files could be checked against ad standards before delivery.

## The Rebuilt Version

In 2026 I rebuilt my staging site from scratch in vanilla HTML, CSS, and JavaScript, with Claude coding it based on my direction. It's on my portfolio as the Ad Banner Staging Site. The new version adds:

- **Status badges:** Draft, In Review, Approved, and Delivered, color-coded so anyone can see where each banner stands.
- **Automatic versioning,** so reviewers always know which round they're looking at.
- **A launch and replay overlay** for previewing each banner.
- **A file manifest for each banner,** generated from a JSON file, so setting up a new project means editing data, not code.
- **Reference material built in:** a design deck, an HTML5 validator link, ad standards references, and an onboarding guide.
- **A project report** that summarizes the whole campaign.

## Why It's Worth Building

A staging site doesn't make the banners better, but it makes everything around them faster. Fewer emails, fewer mixed-up versions, and less time explaining where things stand. When the volume is high, that time adds up. Building tools like this is also what got me thinking past the banner itself, toward the workflows and operations that surround it.
