# Page: How It Works

URL: `https://devoid.pro/how-it-works`
File: `pages/how-it-works.js`

---

## Purpose

Static, fully hard-coded content page explaining Devoid's operating model: connect your product → deploy AI agents → add human engineers on demand → deliver faster, plus the "Engineering Capacity Cloud" positioning and the Eagle View dashboard pitch. No `fetch()`, no dynamic data — all copy lives directly in the module.

---

## Page Structure

```text
render(appEl) sets appEl.innerHTML:

<div> (centering wrapper, flex min-h-screen flex-col)
  <div> (flex-1 max-w-[1204px] column)

    <div class="flex-1 border-l border-r border-c-300">   ← a + b borders

      ${createNav(false, 'how-it-works')}                  ← light, How It Works active

      <div style="position:relative">
        <div class="blog-c-line">   ← c: 10% from left (reused from /writings)
        <div class="blog-d-line">   ← d: 10% from right (reused from /writings)
        <div class="blog-content-zone">   ← margin 10% each side (reused from /writings)
          <h1> How It Works                          (.blog-page-heading)
          <h2> Turn Your Team Into an AI-Native...    (.hiw-lead-heading)
          <p>  intro                                  (.hiw-lead-text)
          4x .hiw-step blocks (01–04)
          <h2> The Engineering Capacity Cloud         (.hiw-section-title)
          <p>  x3                                     (.hiw-section-text)
          .hiw-compare  (Infrastructure Cloud vs Devoid two-column callout)
          <h2> Eagle View Dashboard                   (.hiw-section-title)
          ... intro + monitor list + closing line

    ${createFooter()}
```

This page deliberately reuses `/writings`' border system (`.blog-c-line` / `.blog-d-line` / `.blog-content-zone`, 10% gutters) and `.blog-page-heading` so it reads as the same visual "theme" as the Writings listing — see `design-system.md`.

---

## Border System

Same 10% gutters as `/writings` — **not** the 20% used on `/writing/:id`. See `rules.md` Rule 2 / `design-system.md` Border System section. No new CSS needed for the a/b/c/d lines; only new component-level classes were added (below).

---

## New CSS Classes (in `custom.css`, own section: "How It Works page")

| Class | Purpose |
| --- | --- |
| `.hiw-lead-heading` / `.hiw-lead-text` | Intro heading + paragraph under the `<h1>` |
| `.hiw-step` | One numbered step block — flex row, top divider, stacks to column under 1024px |
| `.hiw-step-number` | Large light-serif numeral ("01"–"04") |
| `.hiw-step-title` / `.hiw-step-text` | Step heading + body copy, typography mirrors `.post-body` |
| `.hiw-list` | Custom-marker bullet list, reused across all step lists and the Eagle View monitor list |
| `.hiw-section-title` / `.hiw-section-text` / `.hiw-section-subhead` | "The Engineering Capacity Cloud" and "Eagle View Dashboard" section typography |
| `.hiw-compare`, `.hiw-compare-col`, `.hiw-compare-col--devoid`, `.hiw-compare-label`, `.hiw-compare-value` | Side-by-side "Infrastructure Cloud vs Devoid" callout — stacks to a single column under 1024px |

All mobile overrides live in the same `@media (max-width: 1023px)` block as the rest of the section.

---

## Navigation

`createNav(false, 'how-it-works')` — light variant, "How It Works" link marked `aria-current="page"`.

The nav now has **two** links: "How It Works" (`/how-it-works`) and "Writings" (`/writings`), in that order, in both the desktop header and the mobile menu overlay. `createNav(isDark, activePage)` accepts `activePage` as `'how-it-works' | 'writings' | null`.

---

## HEAD_META

```js
{
  title:       'How It Works — Devoid',
  description: 'See how Devoid turns your team into an AI-native engineering organization — connect your product, deploy AI agents, add human engineers on demand, and deliver faster.',
  canonical:   'https://devoid.pro/how-it-works',
  ogType:      'website',
  ogUrl:       'https://devoid.pro/how-it-works',
  jsonLd: [Organization, WebPage nodes]  // see seo-sitemap.md
}
```

Uses a `WebPage` JSON-LD node (not `Blog`/`BlogPosting` — this isn't a writings post).

---

## What to Change and How

### Change step copy

Edit the `step(number, title, bodyHtml)` calls inside `render()`. Each step is `.hiw-step` → `.hiw-step-number` + `.hiw-step-title` + `.hiw-step-text`.

### Change a bullet list

Edit the array passed to the `list([...])` helper — one string per `<li>`.

### Change the comparison callout

Edit the two `.hiw-compare-col` blocks directly in the template literal (label + value pair each).

### Add a new step

Call `step('05', 'Title', '<p>...</p>')` in sequence — no other changes needed, `.hiw-step` handles the divider/spacing automatically.
