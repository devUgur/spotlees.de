<script setup lang="ts">
onMounted(() => {
  console.log("intro 01 mounted");
});

onBeforeUnmount(() => {
  console.log("intro01 bye");
});
</script>

<template>
  <div class="flex place-items-center justify-center">
    <div class="grid relative" @click="$router.push('/')">
      <NuxtImg class="opacity-70 h-28 lg:h-44 rounded-xl" src="logo.webp" v-motion :initial="{ opacity: 0, scale: 0.8 }" :visible="{opacity: 0.7, scale: 1}" :duration="700" />
      <div class="text-white text-sm text-center lg:text-2xl"v-motion-fade-visible  :delay="500" :duration="1000">
        Reinheit die sich sehen lassen kann.
      </div>
    </div>
  </div>
</template>

<style scoped>
.image {
  position: absolute;
  width: 100%;
}
img.bg-layout {
  position: absolute;
  height: 100%;
  width: 100%;
  object-fit: cover;
  animation: zoom 10s linear infinite;
}

img:first-of-type {
  user-select: none;
  -webkit-filter: grayscale(100%);
}

@keyframes zoom {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.1);
  }
}
</style>
