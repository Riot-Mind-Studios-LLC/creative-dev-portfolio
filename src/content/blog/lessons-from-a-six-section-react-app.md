---
title: "What I Learned Building a Six-Section React App"
slug: "lessons-from-a-six-section-react-app"
description: "After my first small React app, I built a full vehicle maintenance tracker. More features meant more ways to break things, and more lessons."
image: ./images/lessons-from-a-six-section-react-app.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["React"]
---

My first React app was a grocery list. For the second one I wanted something with real weight to it, so I built a maintenance tracker for Ford's Panther platform: the Crown Victoria, Grand Marquis, and Town Car, 2003 to 2011. I'm a car guy, and these cars have a loyal community that still keeps them running. That gave me a reason to care about getting it right.

I called it Panther Tracker. Same approach as before: Claude as a mentor, small numbered steps, test each piece before moving on, and a git commit at every milestone. One rule I set for myself was that when something broke, I wanted help finding the bug, not a fix handed to me.

## What's in it

Six sections in a sidebar: Vehicle Profile, Maintenance Log, Reminders, Parts & Costs, Documents, and Settings. Each one has full create, read, update, and delete. Above everything sits a full-width billboard header, and the sidebar has a logo that animates with GSAP and changes with the theme.

The stack was React 19, Vite, Tailwind v4, shadcn/ui on top of Radix, GSAP with `useGSAP`, lucide-react for icons, and react-toastify for notifications. Everything saves to the browser's localStorage. No backend.

After every section, I stopped and looked at what could be better before moving to the next one. I fixed every one of those items before moving on. It slowed me down, but it meant I never built a new section on top of a messy one.

## The bugs worth remembering

**Two components, two copies of the same state.** While working on the billboard and the sidebar logo, I wrote a custom hook to share some state between them. Then I called that hook in both components, expecting them to stay in sync. They didn't. A custom hook isn't shared storage. Every component that calls it gets its own separate copy of the state. The fix was to call it once at the top and pass the values down as props. It sounds obvious written out, but it took a while to see.

**Functions in the wrong place.** I had a function that called a state setter sitting outside the component. The app crashed with a "not defined" error. Functions that update a component's state need to live inside that component, where the setter actually exists.

**Animations getting clipped.** I was animating width and height on an element inside a container with a fixed size, and the animation got cut off. The fix was to animate with transforms like scale and opacity for the visual flourish, and let CSS handle the real size changes. That way the element stays in step with everything around it. I've used GSAP for over ten years, but in banners I rarely had layout around me to worry about. In an app, layout is everywhere.

## Shortcuts I took on purpose

Some decisions were fine for a demo but wouldn't survive real use. Uploaded documents get stored as base64 in localStorage, and exports are plain text. I wrote those down as things to redo if I ever build a production version with a real database.

## Why this one mattered

The grocery app taught me the basics. This one taught me what happens when the basics multiply: six sections, shared state, layout that has to hold up, and decisions that affect later decisions. It's still a beginner's app. But it's the first one where I had to think about how the whole thing fits together, not just how one component works.
