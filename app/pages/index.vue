<template>
  <main id="main">
    <section class="home-hero" aria-labelledby="hero-title">
      <picture class="hero-image"><source type="image/avif" srcset="/images/planetarium-597.avif 597w"><source type="image/webp" srcset="/images/planetarium-597.webp 597w"><img src="/images/planetarium.jpg" srcset="/images/planetarium-597.jpg 597w" sizes="100vw" width="597" height="335" alt="Cosmos planetaariumi kuppel mere ääres" fetchpriority="high"></picture>
      <h1 id="hero-title">COSMOS:<br><span>LINNA PLANETAARIUM</span></h1>
    </section>
    <div class="gold-rule"></div>
    <section class="intro-section"><div class="content-width"><h2>Cosmos Planetaarium</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tristique ex massa, id rhoncus justo dictum et. Aliquam bibendum fermentum nisl, in convallis sapien pulvinar sit amet. Donec a cursus ipsum. In rutrum feugiat mollis. Donec sollicitudin ultrices odio, in sodales ante pharetra vitae.</p><p>Quisque tincidunt odio dui, et consectetur eros sodales a. In bibendum nisl at blandit sollicitudin. Nunc mollis nunc dui, eu egestas nisi iaculis vel. Praesent efficitur magna id neque aliquet vestibulum. Maecenas pretium hendrerit leo, vel tincidunt est pulvinar eu.</p></div></section>
    <section class="mascot-section"><div class="mascot-copy"><h2>KOHTU MEIE MASKOTTIGA!</h2><h3>Veenus: Kosmonaut-Rebane!</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tristique ex massa, id rhoncus justo dictum et. Aliquam bibendum fermentum nisl, in convallis sapien pulvinar sit amet. Donec a cursus ipsum. In rutrum feugiat mollis. Donec sollicitudin ultrices odio, in sodales ante pharetra vitae.</p></div><img class="mascot" src="/images/fox-cosmonaut.png" width="600" height="620" alt="Veenus, Cosmos planetaariumi kosmonaut-rebane" loading="lazy"><div class="fox-pictures"><img src="/images/fox-640.webp" srcset="/images/fox-640.webp 640w, /images/fox-1280.webp 1280w" sizes="(max-width: 700px) 90vw, 35vw" width="1285" height="960" alt="Rebane lumises metsas" loading="lazy"><img src="/images/fox-640.webp" srcset="/images/fox-640.webp 640w, /images/fox-1280.webp 1280w" sizes="(max-width: 700px) 90vw, 35vw" width="1285" height="960" alt="Rebane talvises looduses" loading="lazy"></div></section>
    <section class="latest-section"><div class="content-width"><h2>UUSIMAD PROGRAMMID</h2><div class="program-grid home-programs"><ProgramCard v-for="item in latestPrograms" :key="item.title" v-bind="item" /></div></div></section>
    <section class="news-section"><div class="content-width"><h2>UUDISED</h2><details v-for="n in 4" :key="n"><summary>Meie planetaariumit külastas kuulus laulja</summary><p>Meil oli rõõm tervitada erikülalist ja jagada temaga tähistaeva avastamise rõõmu.</p></details></div></section>
    <section class="map-banner" aria-label="Asukoht Tallinnas"><div class="map-art" role="img" aria-label="Stiliseeritud linnakaart"><span class="map-pin">Cosmos<br>●</span></div><div class="map-message"><strong>ASTU<br>LÄBI!</strong><a href="https://maps.google.com/?q=P%C3%B5hja+puiestee+29+Tallinn">Ava Google Maps →</a></div></section>
  </main>
</template>

<script setup lang="ts">
const latestPrograms = [1, 2].map((n) => ({ title: 'Title', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', image: '/images/planetarium-show-640.webp', badges: ['Kogu pere', 'Soodusega'], href: '/detailleht' }))
</script>
