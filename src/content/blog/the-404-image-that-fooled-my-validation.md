---
title: "The 404 Image That Fooled My Validation"
slug: "the-404-image-that-fooled-my-validation"
description: "A broken image URL should trigger an error. In my product feed banner, it didn't, and the reason was a CDN being a little too helpful."
image: ./images/the-404-image-that-fooled-my-validation.jpg
pubDate: 2026-12-07
isDraft: false
author: "Adrian Velazquez"
tags: ["Ad Tech", "Banners"]
---

This is a short one, about a bug from my programmatic banner practice.

I was building a banner that pulls products from a feed. Each product comes with an image URL, and the banner loads that image before it starts animating. If the image fails, the banner is supposed to fall back to something safe instead of showing a broken image to whoever's looking at the ad.

The standard way to check that is to load the image with an `<img>` element and listen for `onload` or `onerror`:

```js
const img = new Image();
img.onload = () => {
  /* good to go */
};
img.onerror = () => {
  /* use the fallback */
};
img.src = url;
```

So I tested it. I pointed the banner at an image URL that doesn't exist, expecting `onerror` to fire.

It fired `onload`.

## What was going on

The image host's CDN wasn't returning nothing for a missing file. It returned a 404 status along with a placeholder image. A real, valid image the browser could decode.

And that's the catch. `onerror` on an image doesn't care about the HTTP status. It only fires when the browser can't decode what came back. A 404 with a perfectly good placeholder image decodes fine, so as far as the `<img>` element is concerned, everything worked.

My validation passed. The banner would have shown a placeholder graphic in a live ad.

## The fix

I stopped trusting the image element to tell me whether the file was real. Instead, I check the URL with `fetch` first, which does give me the status code:

```js
const res = await fetch(url);
if (!res.ok) {
  /* use the fallback */
}
```

If the response isn't OK, the banner uses the fallback. Only a real, successful response moves on to loading the image.

## The lesson

The test passed. If I'd only checked that `onerror` was wired up, I'd have moved on thinking the fallback worked. It only showed up because I tested with a URL I knew was broken and actually looked at what came back.

In a static banner, this never comes up. Every image is in the package, and you can see it before it ships. Once the content comes from somewhere else, you can't assume what you'll get back, so you have to test the failure cases on purpose and not just the cases where everything works.
