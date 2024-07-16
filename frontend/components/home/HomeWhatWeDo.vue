<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
</script>
<template>
  <div
    id="home-what-we-do-component"
    class="min-h-screen grid gap-16 p-12 py-24 place-items-center place-content-center"
  >
    <div class="text-center text-3xl lg:text-4xl" v-motion-pop-visible :duration="500">WAS WIR MACHEN ?</div>
    <div class="container mx-auto flex justify-center flex-wrap gap-10">
      <div class="card">
        <div class="icon">
          <img class="h-24" src="@/assets/svg/private_house.svg" />
        </div>
        <div class="name font-bold text-center">PRIVATHÄUSER</div>
        <div class="description text-center">
          Die Reinigung und Entrümplung Privater Kunden gehört ebenfalls zu
          unseren Tätigkeiten.
        </div>
      </div>

      <div class="card">
        <div class="icon">
          <img class="h-24" src="@/assets/svg/buildings.svg" />
        </div>
        <div class="name font-bold text-center">UNTERHALTSREINIGUNG</div>
        <div class="description text-center">
          Gewerbliche Reinigungen sind ein fester Bestandteil der
          Unternehmensroutine.
        </div>
      </div>

      <div class="card">
        <div class="icon">
          <img class="h-24" src="@/assets/svg/winter-cold.svg" />
        </div>
        <div class="name font-bold text-center">
          WINTERDIENST / HAUSMEISTERSERVICE
        </div>
        <div class="description text-center">
          Unsere Winterdienst und der Hausmeisterservice sind 24 Stunden
          erreichbar.
        </div>
      </div>

      <div class="card">
        <div class="icon">
          <img class="h-24" src="@/assets/svg/cleaner.svg" />
        </div>
        <div class="name font-bold text-center">HOCHDRUCKREINIGUNG</div>
        <div class="description text-center">
          Ein weiterer Schwerpunkt unseres Unternehmens ist die Graffiti
          Entfernung und weitere Arbeiten mit dem HD-Gerät
        </div>
      </div>

      <div class="card">
        <div class="icon">
          <img class="h-24" src="@/assets/webp/window_cleaner.webp" />
        </div>
        <div class="name font-bold text-center">GLAS- UND FENSTERREINIGUNG</div>
        <div class="description text-center">
          Glas und Fensterreinigung jeglicher Art gehören auch zu unseren
          Dienstleistungen.
        </div>
      </div>
    </div>
    <div class="flex place-items-center">
      <NuxtLink class="hover:underline" to="/leistungen"
        >Mehr erfahren</NuxtLink
      >
      <ChevronRight
        class="text-[var(--primary-color)] size-5 mt-1"
      ></ChevronRight>
    </div>
  </div>
</template>

<style scoped>
.card {
  background-color: gainsboro;
  flex: 1 1 140px;
  padding: 20px 15px;
  display: grid;
  place-items: center;
  max-width: 240px;
  gap: 1rem;
  @apply rounded-md;
}
.card .name {
  color: var(--primary-color);
}
</style>
