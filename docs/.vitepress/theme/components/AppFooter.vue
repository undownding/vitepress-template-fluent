<script setup lang="ts">
const columns = [
  {
    heading: "What's new",
    links: ['Surface Pro', 'Surface Laptop', 'Microsoft Copilot', 'Microsoft 365', 'Windows 11 apps'],
  },
  {
    heading: 'Microsoft Store',
    links: ['Account profile', 'Download Center', 'Microsoft Store support', 'Returns', 'Order tracking'],
  },
  {
    heading: 'Education',
    links: ['Microsoft in education', 'Devices for education', 'Microsoft Teams for Education', 'Azure for students'],
  },
  {
    heading: 'Business',
    links: ['Microsoft Cloud', 'Microsoft Security', 'Dynamics 365', 'Microsoft 365', 'Microsoft Power Platform'],
  },
  {
    heading: 'Developer & IT',
    links: ['Azure', 'Microsoft Developer', 'Microsoft Learn', 'Explore ISV Success', 'Microsoft Tech Community'],
  },
  {
    heading: 'Company',
    links: ['Careers', 'About Microsoft', 'Company news', 'Privacy at Microsoft', 'Investors', 'Sustainability'],
  },
]
</script>

<template>
  <footer class="ft">
    <div class="ft__inner">
      <p class="ft__lead">Follow Microsoft</p>
      <div class="ft__cols">
        <div v-for="col in columns" :key="col.heading" class="ft__col">
          <h4>{{ col.heading }}</h4>
          <ul>
            <li v-for="link in col.links" :key="link">
              <a :href="`#${link}`">{{ link }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="ft__bar">
      <div class="ft__bar-inner">
        <div class="ft__legal">
          <a href="#sitemap">Sitemap</a>
          <a href="#contact">Contact Microsoft</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms of use</a>
          <a href="#trademarks">Trademarks</a>
          <a href="#about-ads">About our ads</a>
        </div>
        <div class="ft__copy">© {{ new Date().getFullYear() }} Fluent Workspace — a VitePress template.</div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft {
  background: var(--fluent-subtle);
  color: var(--fluent-fg-muted);
  border-top: 1px solid var(--fluent-border);
}
.ft__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 56px 32px 32px;
}
.ft__lead {
  margin: 0 0 24px;
  color: var(--fluent-fg);
  font-weight: 600;
}
.ft__cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 32px 24px;
}
.ft__col h4 {
  color: var(--fluent-fg);
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.ft__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.ft__col a {
  color: var(--fluent-fg-muted);
  font-size: 13px;
  text-decoration: none;
}
.ft__col a:hover { color: var(--fluent-accent); text-decoration: underline; }

.ft__bar {
  border-top: 1px solid var(--fluent-border);
  background: color-mix(in srgb, var(--fluent-bg) 80%, black 6%);
}
.ft__bar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 18px 32px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12px;
}
.ft__legal { display: flex; gap: 18px; flex-wrap: wrap; }
.ft__legal a {
  color: var(--fluent-fg-muted);
  text-decoration: none;
}
.ft__legal a:hover { color: var(--fluent-accent); }
.ft__copy { color: var(--fluent-fg-muted); }

@media (max-width: 640px) {
  .ft__inner { padding: 40px 20px 24px; }
  .ft__bar-inner { padding: 16px 20px; }
}
</style>
