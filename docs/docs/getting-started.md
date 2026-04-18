# Getting started

This template combines [VitePress](https://vitepress.dev/) with [Fluent UI Web Components](https://learn.microsoft.com/en-us/fluent-ui/web-components/) to give you an Office 365-style landing page that is also a fully functional documentation site.

## Prerequisites

- Node.js 18+
- A package manager (npm, pnpm, or bun)

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

The dev server prints a local URL. Home page, products, and solutions use the custom `fluent-home` layout; any other markdown file (like this one) uses VitePress's default documentation layout.

## Project layout

```
docs/
├── .vitepress/
│   ├── config.ts            # Site metadata + navigation
│   └── theme/
│       ├── index.ts         # Theme entry, registers Fluent components
│       ├── fluent.client.ts # Client-only Fluent design system setup
│       ├── Layout.vue       # Chooses between fluent-home and default
│       ├── components/      # Hero, ProductGrid, FeatureSection, CTA, header, footer
│       └── styles/          # Design tokens and globals
├── index.md                 # Home
├── products.md              # Products landing
├── solutions.md             # Solutions landing
└── docs/*.md                # Standard documentation pages
```

## Using Fluent components in markdown

Any Fluent web component is registered globally. Drop it into a markdown file:

```html
<fluent-button appearance="accent">Click me</fluent-button>
<fluent-card>Hello from Fluent UI</fluent-card>
```

Live demo:

<fluent-card style="padding: 16px; display: inline-flex; gap: 12px; align-items: center;">
  <span>Try me →</span>
  <fluent-button appearance="accent">Click me</fluent-button>
</fluent-card>

## Customize the brand

Design tokens live in `docs/.vitepress/theme/styles/vars.css`. Override `--fluent-accent`, spacing, and surface colors there. The Fluent design system base luminance is kept in sync with VitePress's dark toggle automatically.
