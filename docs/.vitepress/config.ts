import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Fluent Workspace',
  description: 'A VitePress + Fluent UI template in Office 365 style',
  lang: 'en-US',
  cleanUrls: true,
  base: process.env.DOCS_BASE ?? '/vitepress-template-fluent/',
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    [
      'link',
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    ],
  ],
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('fluent-'),
      },
    },
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Fluent Workspace',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Products', link: '/products' },
      { text: 'Solutions', link: '/solutions' },
      { text: 'Docs', link: '/docs/getting-started' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/undownding/vitepress-template-fluent' },
    ],
    footer: {
      message: 'Built with VitePress + Fluent UI Web Components',
      copyright: `© ${new Date().getFullYear()} Fluent Workspace`,
    },
  },
})
