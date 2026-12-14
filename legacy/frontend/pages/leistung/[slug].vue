<template>
  <div id="one-service-view">
    <div class="container" v-if="currentService">
      <h2 id="title" ref="title" class="text-4xl">{{ currentService.name }}</h2>
      <div class="hidden lg:flex justify-between">
        <div class="flex place-items-center">
          <ChevronLeft
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronLeft>
          <NuxtLink class="hover:underline" to="/leistungen"
            >Alle Leistungen</NuxtLink
          >
        </div>
        <div class="flex place-items-center">
          <NuxtLink class="hover:underline" to="/kontakt"
            >Jetzt Kontakt aufnehmen</NuxtLink
          >
          <ChevronRight
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronRight>
        </div>
      </div>
      <div class="content" v-if="true">
        <div class="descr">
          <div class="text" ref="descrText">{{ currentService.descr }}</div>
        </div>
        <div id="slug-image" ref="image" :style="{backgroundImage: 'url('+currentService.img+')'}"></div>
      </div>
      <div class="grid justify-center gap-4 text-center lg:hidden">
        <div class="flex place-items-center justify-center">
          <ChevronLeft
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronLeft>
          <NuxtLink class="hover:underline" to="/leistungen"
            >Alle Leistungen</NuxtLink
          >
        </div>
        <div class="flex place-items-center justify-center">
          <NuxtLink class="hover:underline" to="/kontakt"
            >Jetzt Kontakt aufnehmen</NuxtLink
          >
          <ChevronRight
            class="text-[var(--primary-color)] size-5 mt-1"
          ></ChevronRight>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from "vue";
import { useRoute } from "vue-router";
import gsap from "gsap";
import ServicesJsonObject from "@/assets/json/Services.json";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";

interface Service {
  name: string;
  descr: string;
  to: string;
  img?: string;
}

const route = useRoute();
const title = ref<HTMLElement | null>(null);
const descrText = ref<HTMLElement | null>(null);
const image = ref<HTMLElement | null>(null);

const currentService = computed<Service | null>(() => {
  const services: Service[] = ServicesJsonObject;
  for (let i = 0; i < services.length; i++) {
    let service = services[i];
    if (service.to.includes(route.params.slug.toString())) {
      return service;
    }
  }
  return null;
});

const animateTitle = () => {
  if (title.value) {
    gsap.fromTo(
      title.value,
      { opacity: 0, x: "-100%" },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
    );
  }
};

const animateDescrText = () => {
  if (descrText.value) {
    gsap.fromTo(
      descrText.value,
      { opacity: 0, y: "-100%" },
      { delay: 0.3, opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
    );
  }
};

const animateImage = () => {
  if (image.value) {
    gsap.fromTo(
      document.querySelector("#slug-image"),
      { opacity: 0, x: "100%" },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", delay: 0.5 }
    );
  }
};

onMounted(() => {
  animateTitle();
  animateDescrText();
  //animateImage();
});

watch(
  () => currentService.value?.name,
  (newValue) => {
    if (newValue) {
      animateTitle();
    }
  }
);

watch(
  () => currentService.value?.descr,
  (newValue) => {
    if (newValue) {
      animateDescrText();
    }
  }
);

watch(
  () => currentService.value?.img,
  (newValue) => {
    if (newValue) {
      //animateImage();
    }
  }
);
</script>

<style scoped>
.container {
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 30px;
  min-height: calc(100vh - 80px);
  width: calc(100% - 40px);
  overflow: hidden;
  margin: 0 auto;
}
#title {
  color: var(--primary-color);
}
.content {
  display: flex;
  place-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.descr {
  flex: 1 1 400px;
  color: var(--font-color-dark);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

button {
  background-color: rgb(28, 28, 24);
  border-radius: 5px;
}

button:hover {
  background-color: #fa0b18;
}

.descr button {
  margin-top: 15px;
}

#slug-image{
  flex: 1 0 300px;
  height: 400px;
  width: 100%;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
</style>
