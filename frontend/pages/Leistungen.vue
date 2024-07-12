<script setup lang="ts">
import ServiceList from "~/components/service/ServiceList.vue";
</script>

<template>
  <div id="services" class="w-full">
    <div
      id="background-image"
      class="h-full w-full py-12 lg:py-24 px-6 lg:px-12 grid"
    >
      <div
        id="service-list"
        class="max-w-[1200px] mx-auto h-full grid place-items-center"
      >
        <ServiceList></ServiceList>
      </div>
    </div>
  </div>
</template>

<style scoped>
#services,
#background-image {
  min-height: calc(100vh - 80px);
}
#background-image {
  background-image: url("@/assets/webp/services01.webp");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  filter: grayscale(100%);
}
</style>

<style>
#content:hover #background-image {
  filter: grayscale(0%);
}
</style>
