<script setup lang="ts">
import { ref } from "vue";
import { ChevronRight } from "lucide-vue-next";

const isHovered = ref(false);

onMounted(() => {
  console.log("intro 02 mounted");
});

onBeforeUnmount(() => {
  console.log("intro02 bye");
});
</script>

<template>
  <div class="bg-image w-full h-full">
    <!-- <NuxtImg src="/home/intro02.webp" class="bg-layout" /> -->
    <div
      id="home-intro-02-component"
      :class="[
        'h-full w-full duration-700 bg-gray-700 bg-opacity-30 backdrop-blur-sm flex flex-col justify-center place-items-center p-16',
        { '!backdrop-blur-none': isHovered, '!bg-transparent': isHovered },
      ]"
    >
      <div
        class="layout text-center text-white p-4 max-w-[900px] duration-700 flex flex-col gap-4"
        @mouseover="isHovered = true"
        @mouseleave="isHovered = false"
      >
        <div class="title text-3xl lg:text-4xl font-bold" v-motion-pop-visible :duration="500">Was wir bieten</div>
        <div class="lg:text-xl" v-motion-fade-visible :delay="300" :duration="500" :leave="{opacity: 0}">
          Unsere Dienstleistungen garantieren saubere und gepflegte
          Räumlichkeiten. Überzeugen Sie sich von unserer Qualität und unserem
          Engagement.
        </div>
        <button
          class="border duration-700 rounded-xl mt-10 mx-auto flex gap-1 place-items-center p-2 bg-opacity-70"
          :class="{ 'bg-[#3d3d3d]': isHovered }"
          @click="$router.push('/leistungen')"
          v-motion-pop-visible :delay="300" :duration="400"

        >
          Mehr erfahren
          <ChevronRight class="text-white size-5"></ChevronRight>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-image {
  position: absolute;
}
img.bg-layout {
  position: absolute;
  height: 100%;
  width: 100%;
  object-fit: cover;
  animation: zoom 10s linear infinite;
}

img {
  user-select: none;
  -webkit-filter: grayscale(100%);
}

.layout {
  transition: background-color 0.3s;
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
