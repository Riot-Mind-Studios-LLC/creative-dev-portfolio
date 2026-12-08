---
title: "Tracking Eight Ads From One Template"
slug: "tracking-eight-ads-from-one-template"
description: "How one DCO banner template gives each of its eight audience-specific ads its own click URL, so reporting can tell them apart."
image: ./images/tracking-eight-ads-from-one-template.jpg
pubDate: 2026-12-08
isDraft: false
author: "Adrian Velazquez"
tags: ["Case Study", "Ad Tech"]
---

## The Problem

My Orrin DCO (Dynamic Creative Optimization) demo is one 300×250 banner template that produces eight ads. Each ad speaks to a different audience, with its own headline, offer, and paint color, all pulled from a data feed.

The ads share one template, but they still need separate click reporting. If someone clicks the New York version, the report should say New York, not just "the banner."

## Diagnosis

A standard banner has one click URL, called the clickTag. Put a single clickTag in the template, and every version sends people to the same place with the same tracking. There would be no way to tell which version earned the click.

So the click destination couldn't live in the template. It had to live in the feed, next to the copy it belongs to.

## The Fix

Each row in the feed has its own exit URL, tagged with UTM (Urchin Tracking Module) values for source and content. The base URL carries the source, and each row adds its own content value:

```js
const exitBase =
  "https://riot-mind-studios-llc.github.io/creative-dev-portfolio/?utm_source=orrin_dco&utm_content=";

// one feed row
{
  id: "nyc",
  audience: "Geo · New York",
  headline: "New York, meet the quiet commute.",
  exit_url: exitBase + "nyc",
}
```

When the banner loads, the template picks its row and sets the clickTag from it:

```js
window.clickTag = row.exit_url;
```

The click handler reads the clickTag at the moment of the click, so it always opens the current row's URL:

```js
document.addEventListener("click", function (e) {
  if (e.target.id === "hit") window.open(window.clickTag, "_blank", "noopener");
});
```

I named the feed fields so they map to dynamic content in ad servers like Campaign Manager 360 or Flashtalking.

## The Result

Each of the eight ads opens its own tagged URL, so one template can still report by audience.

This is a self-hosted demo. It hasn't run on a live ad server, and I'm not presenting it as campaign experience. What it shows is the setup: tracking that lives in the data, so adding a ninth audience means adding a feed row, not editing the template.
