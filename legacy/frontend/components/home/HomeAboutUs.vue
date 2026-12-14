<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
</script>

<template>
  <div
    id="home-about-us"
    class="min-h-screen grid place-items-center place-content-center"
  >
    <div
      class="container mx-auto flex flex-wrap-reverse gap-12 place-items-center"
    >
      <div class="w-full h-full left">
        <div id="about-us-img" class="h-[400px] rounded-xl"></div>
      </div>
      <div
        class="overflow-hidden grid gap-4 w-full h-full right place-items-center lg:place-items-start"
      >
        <div class="text-3xl lg:text-4xl uppercase" v-motion-slide-visible-left :duration="500">
          <span>Über Uns</span>
        </div>
        <div class="text-center lg:text-left">
          Spotlees Facility Management ist ein aufstrebendes Unternehmen für
          Gebäudemanagement und Reinigungsdienste mit Sitz in Dortmund, das sich
          zum Ziel gesetzt hat, durch herausragende Servicequalität,
          kundenorientierte Lösungen und effiziente Betriebsabläufe ein
          führender Anbieter von Gebäudemanagement- und Reinigungsdiensten in
          Dortmund und Umgebung zu werden.
        </div>

        <div class="flex place-items-center">
          <NuxtLink class="hover:underline font-bold" to="/ueber-uns"
            >Mehr erfahren</NuxtLink
          >
          <ChevronRight
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronRight>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
#about-us-img {
  background-image: url("@/public/webp/about01.webp");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  -webkit-filter: grayscale(100%);
}

.left {
  flex: 1 1 400px;
}

.right {
  flex: 1 1 400px;
}
</style>
