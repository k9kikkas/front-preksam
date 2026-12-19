<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Liigu põhisisu juurde</a>
    <header class="site-header">
      <NuxtLink class="brand" to="/" aria-label="Cosmos, avaleht"><picture><source srcset="/images/cosmos-logo.svg" type="image/svg+xml"><img src="/images/cosmos-logo.png" alt="" width="143" height="97"></picture></NuxtLink>
      <nav class="primary-nav" aria-label="Põhinavigatsioon">
        <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" :aria-current="isCurrent(item.to) ? 'page' : undefined">{{ item.label }}</NuxtLink>
      </nav>
    </header>
    <NuxtPage />
    <footer class="site-footer">
      <div class="footer-main">
        <section class="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Kontakt</h2>
          <p class="icon-line"><span class="icon-line-icon" aria-hidden="true"><picture><source srcset="/images/icons/LocationPin.svg" type="image/svg+xml"><img src="/images/icons/LocationPin.png" width="32" height="32" alt=""></picture></span><span>Põhja pst 29,<br>10415 Tallinn</span></p>
          <p class="icon-line"><span class="icon-line-icon" aria-hidden="true"><picture><source srcset="/images/icons/Envelope.svg" type="image/svg+xml"><img src="/images/icons/Envelope.png" width="32" height="32" alt=""></picture></span><a href="mailto:info@cosmos.ee">info@cosmos.ee</a></p>
          <p class="icon-line"><span class="icon-line-icon" aria-hidden="true"><picture><source srcset="/images/icons/Telephone.svg" type="image/svg+xml"><img src="/images/icons/Telephone.png" width="32" height="32" alt=""></picture></span><a href="tel:+3726196078">619 6078</a></p>
          <p class="icon-line"><span class="icon-line-icon" aria-hidden="true"><picture><source srcset="/images/icons/Instagram.svg" type="image/svg+xml"><img src="/images/icons/Instagram.png" width="32" height="32" alt=""></picture></span><a href="https://www.instagram.com/cosmos_planetarium/">@cosmos_planetaarum</a></p>
        </section>
        <section aria-labelledby="hours-title"><h2 id="hours-title">Avatud</h2><p>E – R 10:00–19:00<br>L – P 10:00–17:00</p><p class="holiday-hours">24.12 SULETUD!<br>1.01 SULETUD!</p></section>
      </div>
      <div class="footer-bottom"><p>Cosmos Planetaarium OÜ kõik õigused kaitstud</p><nav aria-label="Jaluse navigatsioon"><NuxtLink v-for="item in navItems" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink></nav></div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const navItems = [
  { label: 'Avaleht', to: '/' },
  { label: 'Programmid', to: '/programmid' },
  { label: 'Detailleht', to: '/detailleht' },
  { label: 'Kontakt', to: '/kontakt' },
  { label: 'Piletid', to: '/piletid' },
]
const isCurrent = (to: string) => route.path === to
</script>
