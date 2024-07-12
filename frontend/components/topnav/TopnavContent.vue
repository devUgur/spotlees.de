<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { useTopnavStore } from "@/store/topnav";

const links = computed(() => {
  return useTopnavStore().getLinks;
});

import { ChevronDown } from "lucide-vue-next";
</script>

<template>
  <nav
    class="hidden relative lg:flex max-w-[700px] w-full content justify-evenly place-items-center gap-4"
  >
    <NuxtLink
      :to="link.to"
      @click="useTopnavStore().closeDropdown"
      class="font-bold px-1 text-[#8d8d8d] underline-link flex"
      @mouseenter="useTopnavStore().handleDropdown(link)"
      v-for="link in links"
      :key="link.name"
      :active-class="'active'"
      >{{ link.name }}
      <ChevronDown v-if="link.dropdowns"></ChevronDown>
    </NuxtLink>
  </nav>
</template>

<style>
a.underline-link {
  position: relative;
  overflow: hidden;
}

a.active {
  color: #3d3d3d;
}

a.underline-link::before {
  content: "";
  position: absolute;
  bottom: calc(50% - 2px);
  left: 50%;
  width: 0;
  height: 2px;
  background-color: var(--primary-color);
  transform: translateX(-50%) scaleX(0);
  transform-origin: 50% 100%;
  transition: transform 0.3s ease-in-out;
}

a.underline-link:hover::before {
  width: 100%;
  transform: translateX(-50%) scaleX(1);
}
</style>
