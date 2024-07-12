<script setup lang="ts">
import HomeParallaxBanner from "~/components/home/HomeParallaxBanner.vue";
import HomeWhatWeDo from "~/components/home/HomeWhatWeDo.vue";

useHead({
  title: "Spotlees | Startseite",
  meta: [
    {
      name: "description",
      content:
        "Spotlees Facility Managment bietet professionelle Dienstleistungen in Unterhaltsreinigung, Büro- und Gebäudereinigung, Desinfektionsreinigung, Glas- und Fensterreinigung sowie Hausmeister- und Winterdienstservice.",
    },
    {
      name: "keywords",
      content: "Spotlees, Facility, Managment, Dortmund, Gebäudemanagment",
    },
    {
      name: "og:title",
      content: "https://api.spotlees.de/logo.png",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Spotlees Gebäudemanagment aus Dortmund und umgebung.",
    },
    {
      name: "twitter:description",
      content:
        "Spotlees Facility Managment bietet professionelle Dienstleistungen in Unterhaltsreinigung, Büro- und Gebäudereinigung, Desinfektionsreinigung, Glas- und Fensterreinigung sowie Hausmeister- und Winterdienstservice.",
    },
    {
      name: "twitter:image",
      content: "https://api.spotlees.de/logo.png",
    },
  ],
});
</script>

<template>
  <div id="home" class="w-full h-full">
    <HomeIntro></HomeIntro>
    <HomeAboutUs class="py-12 lg:py-24 px-6 lg:px-12"></HomeAboutUs>
    <HomeParallaxBanner></HomeParallaxBanner>
    <HomeWhatWeDo class="py-12 lg:py-24 px-6 lg:px-12"></HomeWhatWeDo>
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}
</style>
