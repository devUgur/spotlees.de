<script setup lang="ts">
import { Mouse } from "lucide-vue-next";
import { useTopnavStore } from "@/store/topnav";

const dropdownIsOpen = computed(() => {
  return useTopnavStore().getDropdownIsOpen;
});
</script>

<template>
  <TopnavMenu></TopnavMenu>
  <div class="h-20"></div>
  <div
    id="topnav-layout"
    :class="{
      'max-h-screen': dropdownIsOpen,
      'h-screen': dropdownIsOpen,
      'backdrop-blur': dropdownIsOpen,
      open: dropdownIsOpen,
    }"
    class="z-10 bg-stone-900 bg-opacity-20 top-0 h-20 w-full fixed flex flex-col transition-[height] duration-[1s]"
  >
    <div
      id="topnav-content"
      class="bg-white w-full flex min-h-20 justify-between place-items-center px-4"
      :class="{ 'shadow-md': !dropdownIsOpen }"
    >
      <div>
        <div
          id="topnav-logo"
          @click="$router.push('/')"
          class="h-20 w-[160px] cursor-pointer"
        ></div>
      </div>
      <TopnavContent></TopnavContent>
      <div class="flex place-items-center">
        <WhatsappLink class="hidden lg:flex" /> <TopnavMenuButton></TopnavMenuButton>
      </div>
    </div>
    <div id="topnav-dropdown" class="h-full max-h-[60vh]">
      <TopnavDropdown></TopnavDropdown>
    </div>
    <div
      @mouseenter="useTopnavStore().closeDropdown"
      class="h-[calc(100%-60vh)] bg-opacity-40 text-white flex justify-center place-items-center overflow-hidden"
      :class="{
        'opacity-100': dropdownIsOpen,
      }"
    >
      <div
        class="flex gap-1 opacity-0 transition-opacity"
        :class="{
          'opacity-100': dropdownIsOpen,
          'duration-[2s]': dropdownIsOpen,
        }"
      >
        <p class="font-bold tracking-wider">Schließen</p>
        <Mouse></Mouse>
      </div>
    </div>
  </div>
</template>

<style scoped>
#topnav-logo{
  background-image: url("https://api.spotlees.de/logo.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
</style>
