<script setup lang="ts">
import { computed } from "vue";
import { useTopnavStore } from "@/store/topnav";

const menuIsOpen = computed(() => {
  return useTopnavStore().getMenuIsOpen;
});
</script>
<template>
  <div
    class="icon nav-icon lg:hidden inline-block"
    style="scale: 0.7"
    :class="{ open: menuIsOpen }"
    @click="useTopnavStore().toggleMenu"
  >
    <span></span>
    <span></span>
    <span></span>
  </div>
</template>

<style scoped>
/* nav-icon */
.nav-icon {
  width: 40px;
  height: 30px;
  position: relative;
  cursor: pointer;
  z-index: 1000;
}
.nav-icon span {
  background-color: #4c4c4c;
  position: absolute;
  border-radius: 2px;
  transition: 0.3s cubic-bezier(0.8, 0.5, 0.2, 1.4);
  width: 100%;
  height: 3px;
}
.nav-icon span:nth-child(1) {
  top: 0px;
  left: 0px;
}
.nav-icon span:nth-child(2) {
  top: 13px;
  left: 0px;
}
.nav-icon span:nth-child(3) {
  bottom: 0px;
  left: 0px;
}
.nav-icon:not(.open):hover span:nth-child(1) {
  transform: scaleX(0.8);
}
.nav-icon:not(.open):hover span:nth-child(2) {
  transform: scaleX(0.5);
}
.nav-icon:not(.open):hover span:nth-child(3) {
  transform: scaleX(0.8);
}
.nav-icon.open span:nth-child(1) {
  top: 13px;
}
.nav-icon.open span:nth-child(2) {
  top: 13px;
}
.nav-icon.open span:nth-child(3) {
  top: 13px;
}
</style>
