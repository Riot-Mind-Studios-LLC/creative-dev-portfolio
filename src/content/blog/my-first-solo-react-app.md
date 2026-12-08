---
title: "My First Solo React App, and the Bugs That Taught Me the Most"
slug: "my-first-solo-react-app"
description: "I built a grocery list app called Don't Forget The Bacon to learn React. The features were fun, but the bugs are what actually taught me how React works."
image: ./images/my-first-solo-react-app.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["React"]
---

I'd done React tutorials before. I'd follow along, the app would work, and a week later I couldn't tell you why it worked. So for my first solo app I picked something small enough to finish and silly enough to stay interesting: a grocery list called Don't Forget The Bacon.

The stack was Vite, React, Tailwind CSS v4, GSAP through the `useGSAP` hook, and a couple of icon libraries. I used Claude as a mentor for the build. It walked me through one step at a time, explained every new concept, and didn't move on until I'd tested the piece I was on and confirmed it worked. That pace mattered. I learn by repetition and by building, not by reading something once and trying to write it cold.

## What the app does

You pick items from preset categories or type in your own. Each item lands on your list as a card with its category icon. There's a light and dark theme, and you can export the list as a text file, share it, or email it.

And then there's the Bacon Meter. It fills up as you add items, but it caps at 90% no matter how much you add. The only way to hit 100% is to add bacon. When you do, the marker spins 360 degrees and you get a message congratulating you. It's the whole reason the app has the name it does.

## Pulling data out of the components

The first thing that threw me was storing the preset categories in their own file, `src/data/presetItems.js`, instead of inside a component. Every tutorial I'd done hardcoded data right where it was used. Moving it out felt like an extra step at first. Then I saw that changing a category meant editing one array instead of digging through JSX, and it clicked.

The icons live in that data file too, as actual component references, not strings. So when an item gets added to the list, it carries its icon with it as an object, `{ name, icon }`, instead of just a name.

## The bugs

This is where I learned the most.

**The missing export.** My data file had no `export default`, so the import came back empty. Small mistake, confusing error.

**`onAdd is not a function`.** This one showed up deep in the component tree when I clicked an item. The function existed. It just never made it down to the component that needed it, because I hadn't passed it as a prop in `App.jsx`. I tracked it down myself by following the data from the top component down, one level at a time, until I found where the chain broke. Data flows down, and if you skip a level, everything below it loses it.

**The animation that stopped firing.** The Bacon Meter has a little flourish once it's capped: when you add another item, it dips to 80% and refills. Except it didn't. The `useGSAP` hook was watching the fill percentage, and once the meter hit its 90% cap, that number stopped changing. No change, no re-run. The fix was to watch the count of non-bacon items instead, since that changes on every add. Lesson learned: a hook's dependency has to be the thing that actually changes, not something calculated from it that can plateau.

**The marker that wouldn't line up.** The SVG marker on the meter kept landing in the wrong spot. I'd been trying to calculate a compressed position range for it. The real fix was simpler: give the bar and the marker the same wrapper so they share one coordinate system. One Tailwind class.

## What I took from it

None of those bugs were hard once I understood them. But each one cleared up a part of React I'd only half understood from tutorials: imports, props, re-renders, and how a component's data and layout fit together. I'd rather build something small and break it a few times than finish a big tutorial without understanding any of it.
