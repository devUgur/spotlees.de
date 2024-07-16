<script setup lang="ts">
import { Mail, Phone } from "lucide-vue-next";
import Info from "@/assets/json/Info.json";
</script>
<template>
  <div
    id="footer-component"
    class="bg-[#3d3d3d] text-white p-12 grid place-items-center gap-8"
  >
    <div id="footer-top" class="flex flex-wrap gap-4 justify-center">
      <NuxtLink to="/#__nuxt" class="content">
        <img class="h-24 rounded-xl" src="@/assets/webp/logo.webp" />
      </NuxtLink>
      <a class="content text-center hover:underline hover:cursor-pointer" target="_blank" href="https://g.co/kgs/2jz7V3n">
        <p>Spotlees Facility Management</p>
        <p>Am Rabensmorgen 76</p>
        <p>44141 Dortmund</p>
      </a>
      <div class="content text-center">
        <div class="flex gap-2 place-items-center">
          <Phone :size="18" strokeWidth="{1}"></Phone>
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
        </div>
        <div class="flex gap-2 place-items-center">
          <Mail :size="18" strokeWidth="{1}"></Mail>
          <a class="hover:underline" href="mailto:“info@spotlees.de”"
            >info@spotlees.de</a
          >
        </div>
        <p>Öffnungszeiten: 7 - 17 Uhr</p>
      </div>
    </div>
    <div class="text-center">Ibrahim Kanli | Geschäftsführer</div>
    <div id="footer-bottom" class="text-center grid gap-4">
      <div class="flex justify-center gap-4">
        <RouterLink to="/impressum">Impressum</RouterLink>
        <RouterLink to="/datenschutzerklaerung">Datenschutz</RouterLink>
        <!-- <RouterLink to="/">AGB</RouterLink> -->
      </div>
      <div>© 2024 Spotlees Facility Management UG.</div>
    </div>
  </div>
</template>
<style scoped>
#footer-component {
  min-height: 400px;
}

.content {
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

a:hover {
  text-decoration: underline;
}
</style>
