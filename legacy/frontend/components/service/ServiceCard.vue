<template>
  <!-- :style="{ backgroundImage: 'url(' + require('@/assets/services/' + service.img) + ')' }" -->
  <NuxtLink
    v-if="service"
    class="card flex rounded-md bg-white bg-opacity-80 hover:bg-opacity-100"
    :to="service.to"
  >
    {{ service.name }}
    <ChevronRight></ChevronRight>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();

const props = defineProps({
  service: Object,
});
</script>

<style scoped>
.name {
  color: white;
  font-size: 22px;
  font-weight: 600;
}

.card {
  flex: 1 1 500px;
  position: relative;
  background-position: center center;
  background-size: cover;
  width: calc(100% - 60px);
  display: flex;
  justify-content: space-between;
  padding: 20px 30px;
}

a {
  color: var(--primary-color);
  font-weight: bold;
}

.card:hover {
  cursor: pointer;
}
</style>
