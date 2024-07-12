// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  app: {
    head: {
      title: "Spotlees Facility Managment",
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.png" },
        { rel: "shortcut icon", type: "image/x-icon", href: "/favicon.png" },
      ],
      meta: [
        {
          name: "description",
          content:
            "Spotlees Gebäudemanagement bietet professionelle Dienstleistungen in Unterhaltsreinigung, Büro- und Gebäudereinigung, Desinfektionsreinigung, Glas- und Fensterreinigung sowie Hausmeister- und Winterdienstservice.",
        },
      ],
    },
  },
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@pinia/nuxt", "@formkit/auto-animate/nuxt", "@nuxt/image"],
  routeRules: {
    "/": { prerender: true },
    "leistung/**": { isr: true },
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  ssr: false,
  nitro: {
    preset: 'node-server'
  }
});
