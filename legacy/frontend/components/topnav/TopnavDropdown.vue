<template>
  <div
    id="dropdown"
    class="bg-white relative w-full overflow-hidden duration-1000 shadow-md"
    :style="{ height: dropdownHeight }"
  >
    <div class="h-full flex gap-8">
      <div class="left h-full w-full relative">
        <transition name="fade">
          <div
            v-if="selectedDropdown"
            class="absolute w-[calc(100%-80px)] h-[calc(100%-80px)] m-[40px] rounded-2xl overflow-hidden"
          >
            <div id="dropdown-image" class="h-full w-full" :style="{ backgroundImage: `url(${selectedDropdown.img})` }">

            </div>
            <!--
            <NuxtImg
              loading="lazy"
              class="w-full h-fit"
              fit="fill"
              v-if="selectedDropdown.img"
              :src="selectedDropdown.img"
              :placeholder="
                img(`${selectedDropdown.img}`, {
                  h: 10,
                  f: 'webp',
                  blur: 2,
                  q: 50,
                })
              "
            ></NuxtImg>
            -->
          </div>
        </transition>
        <div class="h-full flex place-items-center justify-end">
          <NuxtLink
            v-if="dropdownContent?.name"
            :to="dropdownContent.to"
            class="hover:underline dropdown-link text-2xl bg-white px-4 py-2 z-10"
            @click="topnavStore.closeDropdown()"
          >
            {{ dropdownContent.name }}
          </NuxtLink>
        </div>
      </div>
      <div
        class="right w-full flex place-items-center"
        @click="animateDropdownLinks"
      >
        <div class="grid overflow-hidden">
          <NuxtLink
            v-for="dropdown in dropdownContent?.dropdowns || []"
            :key="dropdown.name"
            :to="dropdown.to"
            class="hover:underline dropdown-link"
            @click="topnavStore.closeDropdown(), (selectedDropdown = null)"
            @mouseover="handleHover(dropdown)"
            @mouseleave="selectedDropdown = null"
          >
            {{ dropdown.name }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useTopnavStore } from "@/store/topnav";
import gsap from "gsap";

const img = useImage();

const topnavStore = useTopnavStore();

const dropdownIsOpen = computed(() => topnavStore.getDropdownIsOpen);
const dropdownContent = computed(() => topnavStore.getDropdownContent);

const selectedDropdown = ref<any>(null);

const dropdownHeight = computed(() => {
  return dropdownIsOpen.value ? "100%" : "0";
});

watch(dropdownIsOpen, async (newVal, oldVal) => {
  await nextTick();
  if (newVal) {
    animateDropdownLinks();
  }
});

const drouteLinks = ref<any>(null);

const animateDropdownLinks = () => {
  const links = document.querySelectorAll(".dropdown-link");
  //console.log(links);
  gsap.set(links, { x: "-50%", opacity: 0 });

  const timeline = gsap.timeline();
  timeline.to(links, {
    x: "0%",
    opacity: 1,
    ease: "power2.out",
    stagger: 0.03,
    delay: 0.7,
  });
};

const handleHover = function (element: any) {
  selectedDropdown.value = element;
};
</script>

<style scoped>
#dropdown-image{
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
