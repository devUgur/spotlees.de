<template>
  <div id="intro-background-component">
    <Slide></Slide>
    <div
      id="home-read-more"
      class="flex justify-center place-items-center hover:bg-[var(--primary-color)]"
      @click="$router.push('/#home-about-us')"
    >
      <Mouse id="icon" strokeWidth="1.2" class="text-[#2d3d32] size-8 bounce" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Mouse } from "lucide-vue-next";
</script>

<style scoped>
#home-read-more {
  height: calc(20vh - 80px);
  transition: background-color 0.5s;
}

#home-read-more:hover {
  cursor: pointer;
}
#home-read-more:hover #icon {
  color: white;
}

#icon {
  transition: color 0.5s;
}
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-5px);
  }
  60% {
    transform: translateY(-2px);
  }
}

.bounce {
  animation: bounce 2s infinite;
}
</style>
