<template>
  <main id="main" class="detail-page"><header class="page-heading"><h1>Detailleht</h1></header><section class="detail-content"><div class="detail-inner"><h2>Title</h2><p class="tags"><span>Kogu pere</span><span>Soodusega</span><span class="discount">−20%!</span></p><p class="date-line">kuupäev kuni kuupäev</p><hr><p class="detail-description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tristique ex massa, id rhoncus justo dictum et. Aliquam bibendum fermentum nisl, in convallis sapien pulvinar sit amet. Donec a cursus ipsum. In rutrum feugiat mollis. Donec sollicitudin ultrices odio, in sodales ante pharetra vitae.</p><div class="gallery" aria-label="Programmi pildigalerii"><button type="button" aria-label="Eelmine pilt" @click="step(-1)">‹</button><div class="gallery-track"><img v-for="(pic, i) in gallery" :key="i" :src="pic" alt="Külastajad planetaariumis tähistaeva all" width="640" height="360" loading="lazy"></div><button type="button" aria-label="Järgmine pilt" @click="step(1)">›</button></div><p class="gallery-count" aria-live="polite">{{ current + 1 }} / {{ gallery.length }}</p></div></section><div class="detail-spacer" aria-hidden="true"></div></main>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const gallery = Array.from({ length: 4 }, () => '/images/planetarium-show-640.webp')
const current = ref(0)
function step(direction: number) { current.value = (current.value + direction + gallery.length) % gallery.length }
</script>
