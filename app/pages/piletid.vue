<template>
  <main id="main" class="tickets-page"><header class="page-heading"><h1>Piletid</h1></header><section class="ticket-table" aria-labelledby="ticket-title"><h2 id="ticket-title">Piletid</h2><ul><li v-for="ticket in tickets" :key="ticket.name"><span>{{ ticket.name }}</span><span>{{ ticket.price }}</span><a href="mailto:info@cosmos.ee?subject=Piletite%20tellimine">Osta e-pilet</a></li></ul></section></main>
</template>
<script setup lang="ts">const tickets = [{name:'Täispilet',price:'16€'},{name:'Sooduspilet',price:'13€'},{name:'Koolielikku pilet',price:'6€'},{name:'Saatja pilet',price:'25€'},{name:'Perepilet',price:'40€'},{name:'Pensionär',price:'10€'},{name:'Muuseumikaardiga pilet',price:'0€'}]</script>
