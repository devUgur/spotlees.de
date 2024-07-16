<script setup lang="ts">
useSeoMeta({
  title: "Spotlees Facility Managment",
  ogTitle: "Spotlees Facility Managment",
  description:
    "Spotlees Facility Managment bietet professionelle Dienstleistungen in Unterhaltsreinigung, Büro- und Gebäudereinigung, Desinfektionsreinigung, Glas- und Fensterreinigung sowie Hausmeister- und Winterdienstservice.",
  ogDescription:
    "Spotlees Facility Managment bietet professionelle Dienstleistungen in Unterhaltsreinigung, Büro- und Gebäudereinigung, Desinfektionsreinigung, Glas- und Fensterreinigung sowie Hausmeister- und Winterdienstservice.",
  ogImage: "https://api.spotlees.de/logo.png",
  twitterCard: "summary_large_image",
});
</script>

<template>
  
  <div>
    <NuxtRouteAnnouncer />
    <Topnav></Topnav>
    <div id="view" class="w-full relative overflow-auto">
      <NuxtPage
        :transition="{
          name: 'page',
          mode: 'out-in',
        }"
      />
    </div>
    <Footer></Footer>
  </div>
</template>

<style>
body {
  margin: 0;
}

#view {
  min-height: calc(100vh - 80px);
}

.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
