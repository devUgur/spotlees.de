<template>
  <div id="slide">
    <CircleChevronLeft
      :size="44"
      strokeWidth="{1}"
      :style="{ color: 'var(--secondary-color)' }"
      class="slide-button left"
      @click="prevSlide"
      v-motion
      :initial="{ opacity: 0, x: -100 }"
      :enter="{ opacity: 1, x: 0, scale: 1 }"

    />
    <component
      id="slide-content"
      :is="currentSlideComponent"
      :key="slideIndex"
      class="h-full w-full"
    />
    <div id="slide-image">
      <div
        v-for="(slide, index) in slides"
        class="image opacity-0"
        :style="{ backgroundImage: `url(${slide.image})` }"
        :class="{
          active: index === slideIndex,
          'blur-none': index === slideIndex,
        }"
      ></div>
    </div>
    <CircleChevronRight
      :size="44"
      strokeWidth="{1}"
      :style="{ color: 'var(--secondary-color)' }"
      class="slide-button right"
      @click="nextSlide"
      v-motion
      :initial="{ opacity: 0, x: 100 }"
      :enter="{ opacity: 1, x: 0, scale: 1 }"
    />

    <div id="slide-pagination">
      <div class="pagination border" :class="{'border-4': index === slideIndex}" v-for="(slide, index) in slides" @click="setSlide(index)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { CircleChevronRight, CircleChevronLeft } from "lucide-vue-next";

import HomeIntro01 from "../home/intro/HomeIntro01.vue";
import HomeIntro02 from "../home/intro/HomeIntro02.vue";
import HomeIntro03 from "../home/intro/HomeIntro03.vue";
import HomeIntro04 from "../home/intro/HomeIntro04.vue";

const slides = [
  { title: "", image: "/home/intro01.webp", component: HomeIntro01 },
  { title: "", image: "/home/intro02.webp", component: HomeIntro02 },
  { title: "", image: "/home/intro03.webp", component: HomeIntro03 },
  { title: "", image: "/home/intro04.webp", component: HomeIntro04 },
];

const slideIndex = ref(0);
let intervalId: number | undefined = undefined;

// Computed property for current slide component
const currentSlideComponent = computed(() => {
  return slides[slideIndex.value].component;
});

// Function to set up the interval
const initInterval = () => {
  if (intervalId !== undefined) {
    clearInterval(intervalId);
  }
  intervalId = window.setInterval(nextSlide, 10000);
};

// Methods to navigate slides
const nextSlide = () => {
  slideIndex.value = (slideIndex.value + 1) % slides.length;
  initInterval();
};

const prevSlide = () => {
  slideIndex.value = (slideIndex.value - 1 + slides.length) % slides.length;
  initInterval();
};

const setSlide = (index: number) => {
  slideIndex.value = index
  initInterval();
};

// Set up the interval
onMounted(() => {
  initInterval();
});

// Clean up the interval
onUnmounted(() => {
  if (intervalId !== undefined) {
    clearInterval(intervalId);
  }
});
</script>

<style scoped>
#slide {
  height: 80vh;
  width: 100%;
  overflow: hidden;
  position: relative;
}

#slide-content {
  position: absolute;
  height: 100%;
  width: 100%;
  z-index: 2;
  -webkit-user-select: none;
}

#slide-image {
  position: relative;
  height: 100%;
  width: 100%;
}

.image {
  position: absolute;
  height: 100%;
  width: 100%;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  transition: opacity 1s;
}

.image.active {
  opacity: 1;
  animation: zoom 10s linear infinite;
}

.slide-button {
  position: absolute;
  z-index: 3;
  top: calc(50% - 22px);
  @apply mx-4;
}

.slide-button:hover {
  cursor: pointer;
  color: white;
}

.slide-button.right {
  right: 0;
}

#slide-pagination{
  display: flex;
  justify-content: space-between;
  gap: 10px;
  position: absolute;
  bottom: 30px;
  z-index: 5;
  margin-right: 50%;
  margin-left: calc(50% - 60px);
  max-width: 120px;
  width: 100%;
} 

.pagination {
  height: 20px;
  width: 20px;
  border-radius: 50%;
  cursor: pointer; 
  transition: border 400ms ease-in;
}

@keyframes zoom {
  0% {
    transform: scale(1);
  }
  80% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
</style>
