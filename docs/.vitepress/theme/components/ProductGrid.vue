<script setup lang="ts">
interface Product {
  name: string
  description: string
  icon?: string
  accent?: string
  href?: string
  tag?: string
}

interface Props {
  title?: string
  subtitle?: string
  items?: Product[]
}

withDefaults(defineProps<Props>(), {
  title: 'Apps for work and life',
  subtitle:
    'Do more with familiar apps, all in one place. Create, collaborate, and stay organized.',
  items: () => [
    {
      name: 'Word',
      description: 'Beautiful, polished documents with AI assistance.',
      icon: 'W',
      accent: '#185abd',
    },
    {
      name: 'Excel',
      description: 'Transform data into insights and decisions.',
      icon: 'X',
      accent: '#107c41',
    },
    {
      name: 'PowerPoint',
      description: 'Tell your story with stunning presentations.',
      icon: 'P',
      accent: '#c43e1c',
    },
    {
      name: 'Outlook',
      description: 'Mail and calendar that work the way you do.',
      icon: 'O',
      accent: '#0a60c0',
    },
    {
      name: 'Teams',
      description: 'Chat, call, and collaborate from anywhere.',
      icon: 'T',
      accent: '#6264a7',
    },
    {
      name: 'OneDrive',
      description: 'Your files, synced and shared securely.',
      icon: 'D',
      accent: '#0364b8',
      tag: 'New',
    },
    {
      name: 'OneNote',
      description: 'Capture ideas, organize notebooks, share anywhere.',
      icon: 'N',
      accent: '#7719aa',
    },
    {
      name: 'Forms',
      description: 'Surveys, quizzes, and polls in seconds.',
      icon: 'F',
      accent: '#038387',
    },
  ],
})
</script>

<template>
  <section class="pg" id="apps">
    <div class="pg__head">
      <h2 class="pg__title">{{ title }}</h2>
      <p v-if="subtitle" class="pg__sub">{{ subtitle }}</p>
    </div>

    <div class="pg__grid">
      <a
        v-for="item in items"
        :key="item.name"
        :href="item.href ?? '#'"
        class="tile"
      >
        <div class="tile__icon" :style="{ background: item.accent }">
          {{ item.icon ?? item.name.charAt(0) }}
        </div>
        <div class="tile__body">
          <div class="tile__row">
            <h3 class="tile__name">{{ item.name }}</h3>
            <fluent-badge v-if="item.tag" appearance="accent">{{ item.tag }}</fluent-badge>
          </div>
          <p class="tile__desc">{{ item.description }}</p>
        </div>
        <span class="tile__arrow" aria-hidden="true">→</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.pg {
  max-width: 1280px;
  margin: 0 auto;
  padding: 72px 32px;
}
.pg__head {
  max-width: 720px;
  margin: 0 auto 48px;
  text-align: center;
}
.pg__title {
  font-size: clamp(28px, 3.6vw, 44px);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 14px;
}
.pg__sub {
  color: var(--fluent-fg-muted);
  font-size: 17px;
  line-height: 1.55;
  margin: 0;
}

.pg__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}
.tile {
  position: relative;
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 16px;
  align-items: flex-start;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--fluent-border);
  background: var(--fluent-surface);
  text-decoration: none;
  color: inherit;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.tile:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--fluent-accent) 60%, var(--fluent-border));
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.2);
}
.tile__icon {
  width: 48px; height: 48px;
  border-radius: 10px;
  color: #fff;
  font-weight: 700;
  font-size: 20px;
  display: grid;
  place-items: center;
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.15);
}
.tile__body { min-width: 0; }
.tile__row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.tile__name {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}
.tile__desc {
  font-size: 13px;
  color: var(--fluent-fg-muted);
  line-height: 1.5;
  margin: 0;
}
.tile__arrow {
  color: var(--fluent-fg-muted);
  font-size: 18px;
  transition: transform 0.18s ease, color 0.18s ease;
}
.tile:hover .tile__arrow {
  transform: translateX(4px);
  color: var(--fluent-accent);
}

@media (max-width: 640px) {
  .pg { padding: 48px 20px; }
}
</style>
