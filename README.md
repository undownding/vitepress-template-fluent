# vitepress-template-fluent

A VitePress template that uses [Fluent UI Web Components](https://learn.microsoft.com/en-us/fluent-ui/web-components/) to build an Office 365-style landing site, while still supporting standard markdown-based documentation pages.

## What's inside

- **VitePress** with a custom theme that extends the default.
- **Fluent UI Web Components** registered globally (client-side only to avoid SSR DOM issues).
- A `fluent-home` layout with pre-built `Hero`, `ProductGrid`, `FeatureSection`, and `CallToAction` components.
- A custom Office 365-inspired `AppHeader` and `AppFooter`.
- Dark mode that stays in sync with Fluent's base layer luminance.

## Scripts

```bash
npm install
npm run dev      # start dev server
npm run build    # static site build
npm run preview  # preview the production build
```

## Folder layout

```
docs/
├── .vitepress/
│   ├── config.ts
│   └── theme/
│       ├── index.ts
│       ├── fluent.client.ts
│       ├── Layout.vue
│       ├── components/   # Hero, ProductGrid, FeatureSection, CallToAction, AppHeader, AppFooter
│       └── styles/
├── index.md              # uses layout: fluent-home
├── products.md
├── solutions.md
└── docs/
    └── getting-started.md
```

## Notes on Fluent UI + VitePress

Fluent Web Components are registered via `provideFluentDesignSystem()` and the `fluent-` prefix is declared as a custom-element prefix in `config.ts` so Vue's template compiler does not warn about unknown elements. Registration happens inside an `if (inBrowser)` block because the components touch browser-only APIs and must not run during SSR.
