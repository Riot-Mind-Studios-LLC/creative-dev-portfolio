---
title: "Fitting Variable DCO Copy Inside a Fixed Ad"
slug: "fitting-variable-dco-copy"
description: "One 300×250 template, eight feed rows, eight different copy lengths. How a small fitText function keeps every version inside the frame."
image: ./images/fitting-variable-dco-copy.jpg
pubDate: 2026-12-08
isDraft: false
author: "Adrian Velazquez"
tags: ["Case Study", "Ad Tech", "Banners"]
---

## The Problem

My Orrin DCO (Dynamic Creative Optimization) demo is one 300×250 template that produces eight ads. The copy comes from a data feed, and its length changes with every row. One headline is short. Another runs long. One offer fits easily, the next one barely does.

The banner, though, is always 300×250.

## Diagnosis

A long headline or offer could overflow the layout and spill outside its space or off the banner entirely. The old fix would be to adjust each version by hand. But that defeats the point of one template. If every row needs manual tuning, you've built eight banners the slow way.

The template had to handle any reasonable copy length on its own.

## The Fix

I wrote a `fitText` function that lowers the font size one pixel at a time until the text fits its box:

```js
const fitText = function (el, maxHeight, minSize) {
  let size = parseFloat(el.style.fontSize);
  while (el.offsetHeight > maxHeight && size > minSize) {
    size -= 1;
    el.style.fontSize = `${size}px`;
  }
};
```

Each text element gets its own height limit and its own minimum size, so the copy never shrinks past the point where it's still readable:

```js
fitText(headline, 56, 16); // two lines max
fitText(offer, 26, 15); // one line max
fitText(detail, 32, 10); // two lines max
```

Then the layout positions itself around the final text. The detail line sits right under the offer, wherever the offer ended up:

```js
gsap.set(detail, { top: 40 + offer.offsetHeight + 6 });
```

## The Result

All eight ads rendered inside the frame. Auto-fit brought the Chicago and Seattle offers down to one line, and the banner folder stayed at about 79 KB with no image files. The type is live text and the car is inline SVG (Scalable Vector Graphics).

No row needed hand-adjusting. That's the whole job of a DCO template: the data changes, and the banner holds together.
