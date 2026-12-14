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
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-TYVM87L2DK',
          async: true
        },
        {
          children: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TYVM87L2DK');
          `,
          type: 'text/javascript',
        }
      ]
    },
  },
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@pinia/nuxt", "@formkit/auto-animate/nuxt", "@nuxt/image", '@vueuse/motion/nuxt'],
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
  experimental: {
    payloadExtraction: false,
  }
});
