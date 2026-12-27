// home.ts: GSAP animations for the home page (loaded by src/pages/index.astro).
//   On page load:
//   0. Avatar     = the logo spins into the profile photo
//   On scroll:
//   1. Headlines  = the teal serif words in each section headline wipe in, left to right
//   2. About      = cards rise in while their icons draw themselves
//   3. Skills     = bars fill and percentages count up (replays when a tab is switched)
//   4. Experience = the timeline line follows the scroll; dots pop and cards slide in
//
// The markup holds the FINISHED state of everything. GSAP moves elements to their starting
// state, then plays them back to where the HTML and CSS already put them. So without
// JavaScript, or with "reduce motion" turned on, visitors see the complete page.
//
// Don't put Tailwind's animate-fade-in on an element animated here: a CSS animation overrides
// GSAP's inline styles for the same property, so the two would fight.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText);

/* ---------- SETTINGS ----------
   "top 80%" = when the element's top edge reaches 80% of the way down the screen.
   A smaller number starts the animation later (higher up the screen). */
const enterPoint = "top 80%";
const timelinePoint = "75%"; // where the tip of the timeline line sits on the screen

/* ---------- 0. AVATAR ---------- */
const animateAvatar = () => {
  const avatar = document.querySelector<HTMLElement>(".avatar-intro"); // the class shows the logo first (global.css)
  if (!avatar) return;
  const photo = avatar.querySelector(".hero-photo");
  const logo = avatar.querySelector(".hero-logo");

  // the logo and photo turn together as one disc, and swap in the middle, where the spin is fastest
  // paused: waits for the page to finish loading; delay: lets the logo register before it moves
  const spin = gsap
    .timeline({ paused: true, delay: 0.5, defaults: { duration: 1.4, ease: "power3.inOut" } })
    .fromTo(logo, { rotation: 0 }, { rotation: 360 }, 0)
    .fromTo(photo, { rotation: -360 }, { rotation: 0 }, 0) // ends at 0, so the photo lands upright
    .fromTo(photo, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 0.55)
    .fromTo(logo, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, 0.7)
    // hand control back to the CSS, so the photo-to-logo hover works as before
    .call(() => {
      avatar.classList.remove("avatar-intro");
      gsap.set([photo, logo], { clearProps: "all" });
    });

  // play once everything on the page has loaded (or right away, if it already has)
  const play = () => spin.restart(true); // true = include the delay
  if (document.readyState === "complete") play();
  else window.addEventListener("load", play, { once: true });
};

/* ---------- 1. HEADLINES ---------- */
const animateHeadlines = () => {
  // the teal serif phrase is the span inside each section's h2 (About has two: its "&" signs)
  gsap.utils.toArray<HTMLElement>("h2.section-title").forEach((headline) => {
    const accents = headline.querySelectorAll<HTMLElement>("span");
    if (!accents.length) return;

    // split into words, so the wipe still works when the phrase wraps to two lines on phones
    // aria: "none" = the words stay readable as they are; no extra labels needed
    const split = SplitText.create(accents, { type: "words", aria: "none" });

    // clip-path inset(top right bottom left) crops the word. 110% from the right = fully hidden.
    // The negative values leave room for italic letters that lean outside their box.
    gsap.fromTo(
      split.words,
      { clipPath: "inset(-20% 110% -20% -10%)" },
      {
        clipPath: "inset(-20% -10% -20% -10%)",
        duration: 0.7,
        delay: 0.15,
        ease: "power2.inOut",
        stagger: 0.15,
        scrollTrigger: { trigger: headline, start: enterPoint, once: true },
        onComplete: () => split.revert(), // put the original text back when done
      },
    );
  });
};

/* ---------- 2. ABOUT ---------- */
const animateAbout = () => {
  const cards = gsap.utils.toArray<HTMLElement>(".about-card");
  const iconShapes = ".about-icon > *"; // the paths, lines, and rects inside each icon

  gsap.set(cards, { opacity: 0, y: 24 });
  gsap.set(iconShapes, { drawSVG: "0%" });

  // batch = cards that enter together (one row) animate together, staggered
  ScrollTrigger.batch(cards, {
    start: enterPoint,
    once: true,
    onEnter: (row) => {
      row.forEach((card, idx) => {
        const shapes = card.querySelectorAll(iconShapes);
        gsap
          .timeline({ delay: idx * 0.12 })
          .to(card, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", clearProps: "opacity,transform" })
          .to(shapes, { drawSVG: "100%", duration: 0.9, ease: "power1.inOut", stagger: 0.1 }, 0.2);
      });
    },
  });
};

/* ---------- 3. SKILLS ---------- */
const animateSkills = () => {
  const cards = gsap.utils.toArray<HTMLElement>(".skill-card");
  const tabs = gsap.utils.toArray<HTMLButtonElement>(".skill-tab");
  let activeCategory = tabs.find((tab) => tab.getAttribute("aria-pressed") === "true")?.dataset.category;
  let triggers: ScrollTrigger[] = [];
  let tweens: gsap.core.Timeline[] = [];

  // empty one card: slide the fill out of its track to the left, and show 0%
  const emptyCard = (card: HTMLElement) => {
    gsap.set(card.querySelector(".skill-fill"), { xPercent: -100 });
    card.querySelector(".skill-percent")!.textContent = "0%";
  };

  // fill one card: slide the fill back in while a counter runs from 0 to the skill level
  const fillCard = (card: HTMLElement, delay: number) => {
    const percent = card.querySelector(".skill-percent")!;
    const counter = { value: 0 };
    const showPercent = () => (percent.textContent = `${Math.round(counter.value)}%`);

    return gsap
      .timeline({ delay, defaults: { duration: 1.1, ease: "power2.out" } })
      .to(card.querySelector(".skill-fill"), { xPercent: 0 }, 0)
      .to(counter, { value: Number(card.dataset.level), onUpdate: showPercent }, 0);
  };

  // set up one category: empty its cards, then fill each row as it scrolls into view
  const playCategory = (category?: string) => {
    // stop whatever the last tab was doing
    triggers.forEach((trigger) => trigger.kill());
    tweens.forEach((tween) => tween.kill());
    tweens = [];

    const active = cards.filter((card) => card.dataset.category === category);
    active.forEach(emptyCard);
    triggers = ScrollTrigger.batch(active, {
      start: "top 90%",
      once: true,
      onEnter: (row) => row.forEach((card, idx) => tweens.push(fillCard(card as HTMLElement, idx * 0.08))),
    });
  };

  const onTabClick = (e: Event) => {
    const { category } = (e.currentTarget as HTMLButtonElement).dataset;
    if (category === activeCategory) return;
    activeCategory = category;
    // wait one frame, so the script in Skills.astro has already swapped which cards are showing
    requestAnimationFrame(() => {
      playCategory(category);
      ScrollTrigger.refresh(); // tabs hold different numbers of cards, so everything below has moved
    });
  };

  playCategory(activeCategory);
  tabs.forEach((tab) => tab.addEventListener("click", onTabClick));

  // cleanup, if the visitor turns on "reduce motion" while the page is open
  return () => {
    tabs.forEach((tab) => tab.removeEventListener("click", onTabClick));
    triggers.forEach((trigger) => trigger.kill());
    tweens.forEach((tween) => tween.kill());
    cards.forEach((card) => {
      gsap.set(card.querySelector(".skill-fill"), { clearProps: "transform" });
      card.querySelector(".skill-percent")!.textContent = `${card.dataset.level}%`;
    });
  };
};

/* ---------- 4. EXPERIENCE ---------- */
const animateExperience = () => {
  const timeline = document.querySelector<HTMLElement>(".timeline");
  if (!timeline) return;

  // the line: scrub ties its progress to the scrollbar, forward and backward.
  // start and end use the same screen position, so the tip always sits at timelinePoint.
  // clip-path uncovers the line instead of stretching it, which keeps its gradient in place.
  gsap.fromTo(
    ".timeline-line",
    { clipPath: "inset(0% 0% 100% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      scrollTrigger: { trigger: timeline, start: `top ${timelinePoint}`, end: `bottom ${timelinePoint}`, scrub: true },
    },
  );

  // each role: the dot pops as the line reaches it, then its card slides in. Plays once.
  const isWide = window.matchMedia("(min-width: 48rem)").matches; // Tailwind's md: cards alternate sides
  gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item, idx) => {
    const isLeft = isWide && idx % 2 === 0; // same rule as Experience.astro; on phones all cards sit right
    gsap
      .timeline({ scrollTrigger: { trigger: item, start: `top ${timelinePoint}`, once: true } })
      .from(item.querySelector(".timeline-dot"), { scale: 0, duration: 0.5, ease: "back.out(2.5)" })
      .from(
        item.querySelector(".timeline-card"),
        { opacity: 0, x: isLeft ? -32 : 32, duration: 0.7, ease: "power2.out", clearProps: "opacity,transform" },
        0.1,
      );
  });
};

/* ---------- MAIN ----------
   matchMedia = run all of this only for visitors who haven't asked for reduced motion.
   If that setting changes while the page is open, GSAP undoes everything above. */
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  animateAvatar();
  animateHeadlines();
  animateAbout();
  const cleanUpSkills = animateSkills();
  animateExperience();
  return cleanUpSkills;
});
