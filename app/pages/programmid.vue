<template>
  <main id="main" class="listing-page"><header class="page-heading"><h1>Programmid</h1></header><div class="filters" aria-label="Programmide filtrid"><button v-for="filter in filters" :key="filter" type="button" :class="{ active: selected === filter }" :aria-pressed="selected === filter" @click="selected = filter">{{ filter }}</button></div><div class="program-grid listing-grid"><ProgramCard v-for="item in visiblePrograms" :key="item.id" v-bind="item" /></div></main>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
const filters = ['18+', 'Kogu pere', 'Tasuta', 'Soodusega', 'Koguhind']
const selected = ref('Kogu pere')
const programs = [
  { id: 1, title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['Kogu pere', 'Soodusega'] },
  { id: 2, title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['Kogu pere', 'Soodusega'] },
  { id: 3, title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['Kogu pere', 'Koguhind'] },
  { id: 4, title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['18+', 'Koguhind'] },
  { id: 5, title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['Kogu pere', 'Koguhind'] },
]
const visiblePrograms = computed(() => programs.filter((program) => program.badges.includes(selected.value)))
</script>
