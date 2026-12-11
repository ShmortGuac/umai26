<script setup lang="ts">
const { event, merch } = useAppConfig()
useHead({ title: "Merch · U-mai '26" })
</script>

<template>
  <div class="container-x pt-14">
    <PageHeader eyebrow="Merchandise" title="U-mai '26 Merch">
      Badges, keychains, stickers and lanyards featuring Yuina and Tofu, available on finals day at {{ event.venue }}. Every purchase helps us run the event.
      <template #actions>
        <NuxtLink to="/schedule" class="btn-primary">Getting to the venue</NuxtLink>
      </template>
    </PageHeader>

    <section v-for="c in merch.collections" :key="c.name" class="mt-16">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h2 class="heading-section">{{ c.name }}</h2>
        <div class="flex flex-wrap gap-2">
          <span class="rounded-full border border-orchid/30 bg-ink-800/70 px-4 py-1.5 text-sm text-fg-muted">
            <strong class="font-display text-lg text-white">{{ c.each }}</strong> each
          </span>
          <span v-if="c.set" class="rounded-full bg-gradient-to-r from-peri to-orchid px-4 py-1.5 text-sm text-white">
            <strong class="font-display text-lg">{{ c.set }}</strong> per set
          </span>
        </div>
      </div>
      <p v-if="c.set" class="mt-2 text-sm text-fg-muted">Set: {{ c.setNote.toLowerCase() }} for {{ c.set }}.</p>

      <div class="mt-6 grid gap-3 sm:gap-4" :class="{ 1: 'max-w-xs', 2: 'grid-cols-2' }[c.items.length] ?? 'grid-cols-3'">
        <div v-for="item in c.items" :key="item.name" class="card flex flex-col items-center p-3 text-center sm:p-6">
          <div class="flex h-32 w-full items-center justify-center sm:h-56">
            <img :src="item.img" :alt="item.name" class="max-h-full w-auto max-w-full drop-shadow-[0_10px_30px_rgba(217,77,227,0.25)]" loading="lazy">
          </div>
          <h3 class="mt-3 font-display text-sm font-semibold text-white sm:mt-4 sm:text-lg">{{ item.name }}</h3>
          <p class="text-sm text-fg-muted">{{ c.each }}</p>
        </div>
      </div>

      <template v-if="c.photos.length">
        <p class="eyebrow mt-8">Gallery</p>
        <div class="mt-3 grid gap-3" :class="c.photos.length > 1 ? 'grid-cols-3' : 'max-w-xs'">
          <img
            v-for="p in c.photos"
            :key="p.img"
            :src="p.img"
            :alt="p.alt"
            class="aspect-[3/4] w-full rounded-2xl border border-white/5 object-cover"
            loading="lazy"
          >
        </div>
      </template>
    </section>

    <section class="card mt-16 p-8 text-center sm:p-10">
      <h2 class="font-display text-2xl font-bold text-white">How to buy</h2>
      <p class="mx-auto mt-3 max-w-xl text-fg-muted">{{ merch.howToBuy }}</p>
    </section>
  </div>
</template>
