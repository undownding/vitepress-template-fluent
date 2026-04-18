<script setup lang="ts">
interface Props {
  eyebrow?: string
  title: string
  description?: string
  primaryText?: string
  primaryHref?: string
  secondaryText?: string
  secondaryHref?: string
  image?: string
}

withDefaults(defineProps<Props>(), {
  eyebrow: 'Microsoft 365',
  primaryText: 'Get started',
  primaryHref: '#get-started',
  secondaryText: 'Learn more',
  secondaryHref: '#learn',
})
</script>

<template>
  <section class="hero">
    <div class="hero__bg" aria-hidden="true">
      <span class="blob blob--a" />
      <span class="blob blob--b" />
      <span class="blob blob--c" />
    </div>

    <div class="hero__grid">
      <div class="hero__copy">
        <fluent-badge class="hero__eyebrow" appearance="accent">{{ eyebrow }}</fluent-badge>
        <h1 class="hero__title">{{ title }}</h1>
        <p v-if="description" class="hero__desc">{{ description }}</p>
        <div class="hero__cta">
          <fluent-button appearance="accent" :href="primaryHref">
            {{ primaryText }}
          </fluent-button>
          <fluent-button appearance="outline" :href="secondaryHref">
            {{ secondaryText }}
          </fluent-button>
        </div>
        <div class="hero__trust">
          <span class="trust-dot" />
          Trusted by teams at Contoso, Fabrikam, and Northwind.
        </div>
      </div>

      <div class="hero__visual">
        <div class="glass">
          <div class="glass__bar">
            <span /><span /><span />
          </div>
          <div class="glass__body">
            <slot name="visual">
              <div class="mock">
                <div class="mock__side">
                  <div class="mock__avatar" />
                  <div class="mock__line" />
                  <div class="mock__line mock__line--short" />
                  <div class="mock__line" />
                </div>
                <div class="mock__main">
                  <div class="mock__heading" />
                  <div class="mock__row"><span /><span /><span /></div>
                  <div class="mock__row"><span /><span /><span /></div>
                  <div class="mock__row"><span /><span /><span /></div>
                </div>
              </div>
            </slot>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 96px 32px 72px;
}
.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.55;
}
.blob--a { width: 520px; height: 520px; background: #0078d4; top: -160px; left: -120px; }
.blob--b { width: 420px; height: 420px; background: #8661c5; bottom: -120px; right: 5%; opacity: 0.45; }
.blob--c { width: 300px; height: 300px; background: #50e6ff; top: 30%; right: 25%; opacity: 0.3; }

.hero__grid {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 56px;
  align-items: center;
}
.hero__copy { max-width: 560px; }
.hero__eyebrow {
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 11px;
}
.hero__title {
  font-size: clamp(40px, 5.5vw, 68px);
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-weight: 700;
  margin: 0 0 20px;
  background: linear-gradient(90deg, #0b5fb0, #8661c5 60%, #1f1f1f);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
:global(.dark) .hero__title {
  background: linear-gradient(90deg, #79c0ff, #b392f0 60%, #ffffff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero__desc {
  font-size: 18px;
  line-height: 1.55;
  color: var(--fluent-fg-muted);
  margin: 0 0 28px;
}
.hero__cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}
.hero__trust {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--fluent-fg-muted);
  font-size: 13px;
}
.trust-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #2ea043;
  box-shadow: 0 0 0 4px color-mix(in srgb, #2ea043 25%, transparent);
}

.hero__visual { display: flex; justify-content: center; }
.glass {
  width: 100%;
  max-width: 520px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--fluent-bg) 70%, transparent);
  border: 1px solid var(--fluent-border);
  box-shadow:
    0 30px 60px -15px rgba(15, 23, 42, 0.25),
    0 8px 20px -8px rgba(15, 23, 42, 0.15);
  backdrop-filter: blur(16px) saturate(180%);
  overflow: hidden;
}
.glass__bar {
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--fluent-border);
  background: color-mix(in srgb, var(--fluent-subtle) 60%, transparent);
}
.glass__bar span {
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--fluent-border);
}
.glass__bar span:first-child { background: #ff5f57; }
.glass__bar span:nth-child(2) { background: #febc2e; }
.glass__bar span:nth-child(3) { background: #28c840; }
.glass__body { padding: 20px; }

.mock { display: grid; grid-template-columns: 120px 1fr; gap: 18px; }
.mock__side { display: flex; flex-direction: column; gap: 10px; }
.mock__avatar {
  width: 44px; height: 44px; border-radius: 50%;
  background: linear-gradient(135deg, #0078d4, #8661c5);
}
.mock__line {
  height: 8px; border-radius: 4px;
  background: var(--fluent-subtle);
}
.mock__line--short { width: 60%; }
.mock__main { display: flex; flex-direction: column; gap: 14px; }
.mock__heading {
  height: 18px; width: 60%; border-radius: 4px;
  background: linear-gradient(90deg, #0078d4, #8661c5);
}
.mock__row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.mock__row span {
  height: 36px; border-radius: 6px;
  background: var(--fluent-subtle);
}

@media (max-width: 960px) {
  .hero { padding: 56px 20px 40px; }
  .hero__grid { grid-template-columns: 1fr; gap: 36px; }
  .hero__copy { max-width: none; }
}
</style>
