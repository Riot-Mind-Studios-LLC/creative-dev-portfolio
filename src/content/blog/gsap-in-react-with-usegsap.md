---
title: "Bringing Ten Years of GSAP Into React"
slug: "gsap-in-react-with-usegsap"
description: "I've animated banner ads with GreenSock for over a decade. Using it inside React with the useGSAP hook meant unlearning a few habits."
image: ./images/gsap-in-react-with-usegsap.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["GSAP", "React"]
---

GreenSock has been at the center of my work for my whole career. Every banner I built at five agencies ran on GSAP, first TweenMax and TimelineMax, now GSAP 3. So when I started learning React, the first thing I wanted to know was how my animation work would carry over.

Most of it carried over fine. The animation part didn't change. What changed was everything around it.

## Banners vs. apps

A banner is a closed box. It loads, it plays a timeline, it ends. Nothing on the page changes underneath it, and I control every element in it from the first frame.

A React app is the opposite. Components appear and disappear. State changes and parts of the page re-render. If I start an animation and then React rebuilds the element I was animating, my animation is now pointing at nothing.

That's what the `useGSAP` hook from `@gsap/react` is for. It works like React's `useEffect`, but it cleans up after itself. Any animation created inside it gets reverted when the component goes away, so I'm not leaving orphaned tweens behind.

```jsx
useGSAP(
  () => {
    gsap.from(".card", { y: 20, opacity: 0, stagger: 0.1 });
  },
  { scope: container },
);
```

The `scope` part was new to me too. It limits selectors to one component, so `.card` only finds the cards inside that container instead of every `.card` on the page. In a banner, there was only ever one of everything, so I never had to think about that.

## Watch the right value

The mistake that cost me the most time was about dependencies. You can tell `useGSAP` to re-run when a value changes. In my grocery list app, I had a progress meter that capped at 90%, and a little dip-and-refill animation that was supposed to play each time you added an item after it was full.

It never played. I was telling the hook to watch the fill percentage, and once the meter hit 90%, that number stopped changing. So the hook never re-ran. Once I switched it to watch the item count, which changes every time, it worked.

The rule I took from it: watch the thing that actually changes, not a number calculated from it.

## Don't animate layout

In my maintenance tracker app, I animated an element's width and height inside a container with a fixed size, and it got clipped. In a banner I'd never hit that, because nothing else shares the space. In an app, other elements are resizing at the same time.

What worked was splitting the job. GSAP handles the flourish with transforms like scale and opacity, which don't affect layout. CSS transitions handle the actual size change, so it stays in sync with everything around it.

## What transferred

Easing, timing, sequencing, knowing when an animation feels right and when it drags. None of that had to be relearned. That's ten years of building timelines by hand, and it's something a lot of React developers haven't had a reason to build up.

What I had to learn was React's side: when components mount, when they re-render, and how to clean up after myself. Once I understood that, GSAP in React felt a lot like GSAP anywhere else. The animation work stayed the same. I just had to learn how React handles everything around it.
