<template>
  <div class="container">
    <div class="flex flex-wrap gap-8">
      <div class="left w-full">
        <NuxtImg class="rounded-2xl" src="/webp/about01.webp"></NuxtImg>
      </div>
      <div class="right flex flex-col gap-4">
        <div>
          <h3 class="font-bold">UNSER TEAM</h3>
          <p>Spotlees Family</p>
        </div>
        <p>
          Bei Spotlees Facility Management dreht sich alles um unsere
          Mitarbeiter und ihre Zusammenarbeit.
        </p>
        <p>
          Wir legen großen Wert auf eine Unternehmenskultur, die Ehrlichkeit,
          Offenheit und Direktheit mit Wertschätzung und Respekt verbindet.
          Diese Atmosphäre fördert persönliches Wachstum und trägt dazu bei,
          dass unser Team erstklassige Ergebnisse erzielt.
        </p>

        <div class="flex place-items-center">
          <NuxtLink class="hover:underline font-bold" to="/kontakt"
            >Jetzt online kontakt aufnehmen</NuxtLink
          >
          <ChevronRight
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronRight>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
</script>

<style scoped>
img {
  user-select: none;
  -webkit-filter: grayscale(100%);
}

.left {
  flex: 1 1 300px;
}

.right {
  flex: 1 1 300px;
}
</style>
