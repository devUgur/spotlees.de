<template>
  <div id="services-card-list-component" class="w-full">
    <p
      class="title text-6xl mb-6 text-white font-bold"
      style="letter-spacing: 3px"
    >
      Unsere Leistungen
    </p>
    <div class="list">
      <ServiceCardComponent
        v-for="(service, index) in servicesList"
        :key="service.name + index"
        :id="service.name + index"
        :service="service"
      ></ServiceCardComponent>
    </div>
    <div class="flex justify-between place-items-center text-white mt-8">
      <div class="flex place-items-center">
        <ChevronLeft class="text-[var(--secondary-color)] size-5"></ChevronLeft>
        <NuxtLink class="hover:underline" to="/">Startseite</NuxtLink>
      </div>
      <div class="flex place-items-center">
        <NuxtLink class="hover:underline" to="/kontakt"
          >Jetzt Kontakt aufnehmen</NuxtLink
        >
        <ChevronRight
          class="text-[var(--secondary-color)] size-5"
        ></ChevronRight>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import ServiceCardComponent from "@/components/service/ServiceCard.vue";
import ServicesList from "@/assets/json/Services.json";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";

// Services list
const servicesList = ref(ServicesList);

// Methoden
const animateCards = async () => {
  // Wait for the next DOM update
  await nextTick();
  // Convert the NodeList to an array
  const elements = document.querySelectorAll(".card");
  const elementsArray = Array.from(elements);

  gsap.from(elementsArray, {
    opacity: 0,
    y: 50,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out",
  });
};

// Lifecycle Hook
onMounted(() => {
  animateCards();
});
</script>

<style scoped>
.list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>
