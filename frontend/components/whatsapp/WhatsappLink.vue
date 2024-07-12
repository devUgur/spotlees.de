<script setup lang="ts">
import Info from "@/assets/json/Info.json";
</script>
<template>
  <div id="whatsapp" class="hidden lg:flex gap-2 place-items-center">
    <div class="text-nowrap hover:underline hover:cursor-pointer">
      <a
        target="_blank"
        :href="
          'https://api.whatsapp.com/send?phone=' +
          Info.phone.split('+').join('')
        "
        >{{ Info.phone }}</a
      >
    </div>
    <img class="h-8" src="@/assets/svg/whatsapp.svg" />
  </div>
</template>
