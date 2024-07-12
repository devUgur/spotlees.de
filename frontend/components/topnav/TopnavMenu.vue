<script setup lang="ts">
import { computed } from "vue";
import { useTopnavStore } from "@/store/topnav";
import { RouterLink } from "vue-router";

const links = computed(() => {
  return useTopnavStore().getLinks;
});

const menuIsOpen = computed(() => {
  return useTopnavStore().getMenuIsOpen;
});
</script>

<template>
  <div
    id="mobile-menu"
    class="fixed mt-20 lg:!hidden h-0 w-full z-10 overflow-hidden"
    :class="{ show: menuIsOpen }"
  >
    <div class="relative w-full flex flex-col gap-12 px-8 py-12">
      <div class="flex flex-col">
        <div v-for="link in links" :key="link.name" class="relative h-14">
          <RouterLink
            :to="link.to"
            @click="useTopnavStore().closeMenu"
            class="absolute w-full h-full flex place-items-center px-2 font-bold text-[#3d3d3d] border-b-2"
            >{{ link.name }}</RouterLink
          >
        </div>
      </div>
      <div class="w-full grid gap-2">
        <button
          @click="$router.push('/kontakt'), useTopnavStore().closeMenu()"
          class="p-4 bg-opacity-50 duration-[2s]"
          :class="{ 'bg-white': menuIsOpen }"
        >
          Zum Kontakt Formular
        </button>
        <p
          style="color: var(--primary-color)"
          class="trimmer text-center font-bold uppercase"
        >
          oder
        </p>
        <button
          class="h-14 relative flex bg-opacity-50 duration-[2s]"
          :class="{ 'bg-white': menuIsOpen }"
        >
          <div id="whatsapp" class="">
            <a
              target="_blank"
              class="absolute w-full h-full flex gap-2 justify-center place-items-center text-nowrap hover:underline hover:cursor-pointer"
              href="https://api.whatsapp.com/send?phone=491602116161"
            >
              <span>+49 (0) 1602116161</span>
              <img class="h-8" src="@/assets/svg/whatsapp.svg"
            /></a>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
#mobile-menu {
  transition: all 0.3s linear;
  background-color: rgba(240, 240, 240, 0.7);
}

#mobile-menu.show {
  @apply grid backdrop-blur-lg;
  height: calc(100vh - 80px);
}
</style>
