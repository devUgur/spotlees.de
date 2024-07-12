<script setup lang="ts">
import { ref } from "vue";
import { useField, useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as zod from "zod";
import Info from "@/assets/json/Info.json";
import { Loader2, Mail, Phone } from "lucide-vue-next";

const sending = ref(false);

const validationSchema = toTypedSchema(
  zod.object({
    subject: zod.string({ required_error: "Pflichtfeld *" }),
    name: zod
      .string({ required_error: "Pflichtfeld *" })
      .min(1, { message: "Zu wenig" })
      .max(30, { message: "Too long" }),
    email: zod
      .string({ required_error: "Pflichtfeld *" })
      .min(1, { message: "Pflichtfeld *" })
      .email({ message: "Keine gültige Email adresse" }),
    mobile: zod
      .string({ required_error: "Pflichtfeld *" })
      .min(8, { message: "Zu kurz" }),
    message: zod
      .string({ required_error: "Pflichtfeld *" })
      .min(10, { message: "Nachricht zu kurz *" })
      .max(500, { message: "Too short" }),
  })
);

const { handleSubmit, errors, resetForm } = useForm({
  validationSchema,
});

const { value: subject } = useField("subject");
const { value: name } = useField("name");
const { value: email } = useField("email");
const { value: mobile } = useField("mobile");
const { value: message } = useField("message");

const onSubmit = handleSubmit(async (values) => {
  try {
    sending.value = true;
    const response: any = await $fetch("https://api.spotlees.de/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values), // Ensure the body is JSON stringified
    });

    alert(response.message);

    resetForm();
  } catch (e: any) {
    alert(e.message || "Ein Fehler ist aufgetreten");
    console.log(e);
  } finally {
    sending.value = false;
  }
});

const subjects = [
  "Allgemein",
  "Unterhaltsreinigung",
  "Büro- und Gebäudereinigung",
  "Desinfektionsreinigung",
  "Glas- und Fensterreinigung",
  "Pflaster- und Natursteinreinigung",
  "Graffitireinigung",
  "Hausmeister- und Winterdienstservice",
];
</script>

<template>
  <div class="grid gap-8 p-8 py-24 bg-[var(--secondary-color)]">
    <div class="flex flex-wrap gap-8">
      <div class="left flex flex-col gap-12 w-full">
        <h3 class="text-2xl">Online Kontaktformular</h3>
        <div class="header text-4xl">
          Kontaktieren Sie uns für eine professionelle Beratung
        </div>
        <div class="info grid gap-1">
          <div class="flex gap-2 place-items-center">
            <Mail :size="18" strokeWidth="{1}"></Mail>
            <a class="hover:underline" href="mailto:“info@spotlees.de”"
              >info@spotlees.de</a
            >
          </div>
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
        </div>
        <div class="text">
          Unsere Mission ist es, Ihnen professionelle Beratung und erstklassige
          Gebäudereinigungsdienste zu bieten. Als erfahrene Reinigungsfirma in
          Dortmund und Umgebung kommen wir zu Ihnen vor Ort, um Ihre Bedürfnisse
          zu besprechen und eine gründliche Reinigung zu gewährleisten. Wir
          setzen uns für Ihre Interessen ein und sorgen dafür, dass Ihr Gebäude
          in perfektem Zustand erstrahlt. Vertrauen Sie auf unsere Expertise für
          eine saubere und hygienische Umgebung.
        </div>
      </div>

      <form @submit="onSubmit" class="right grid gap-4">
        <div class="input grid">
          <div
            class="flex justify-between place-items-center gap-2"
            v-auto-animate
          >
            <span>Worum geht es?*</span>
            <span v-if="errors.subject" class="text-sm text-red-600">
              {{ errors.subject }}</span
            >
          </div>
          <select
            v-model="subject"
            name="subject"
            class="max-w-52 bg-white border-2 transition-all transition-duration-2 p-2"
            :class="{ 'border-rose-500': errors.subject }"
          >
            <option v-for="subject in subjects" :key="subject">
              {{ subject }}
            </option>
          </select>
        </div>
        <div class="input grid">
          <div
            class="flex justify-between place-items-center gap-2"
            v-auto-animate
          >
            <span>Name*</span>
            <span v-if="errors.name" class="text-sm text-red-600">
              {{ errors.name }}</span
            >
          </div>
          <input
            v-model="name"
            name="name"
            class="border-2 transition-all transition-duration-2 p-2"
            type="text"
            :class="{ 'border-rose-500': errors.name }"
          />
        </div>
        <div class="input grid">
          <div
            class="flex justify-between place-items-center gap-2"
            v-auto-animate
          >
            <span>Email*</span>
            <span v-if="errors.email" class="text-sm text-red-600">
              {{ errors.email }}</span
            >
          </div>
          <input
            v-model="email"
            name="email"
            class="border-2 transition-all transition-duration-2 p-2"
            type="email"
            :class="{ 'border-rose-500': errors.email }"
          />
        </div>
        <div class="input grid">
          <div
            class="flex justify-between place-items-center gap-2"
            v-auto-animate
          >
            <span>Telefon*</span>
            <span v-if="errors.mobile" class="text-sm text-red-600">
              {{ errors.mobile }}</span
            >
          </div>
          <input
            v-model="mobile"
            name="mobile"
            class="border-2 transition-all transition-duration-2 p-2"
            type="text"
            :class="{ 'border-rose-500': errors.mobile }"
          />
        </div>

        <div class="input grid">
          <div
            class="flex justify-between place-items-center gap-2"
            v-auto-animate
          >
            <span>Ihre Nachricht*</span>
            <span v-if="errors.message" class="text-sm text-red-600">
              {{ errors.message }}</span
            >
          </div>
          <textarea
            v-model="message"
            name="message"
            class="border-2 transition-all transition-duration-2 p-2 h-48"
            :class="{ 'border-rose-500': errors.message }"
            v-auto-animate
          ></textarea>
        </div>
        <div class="text-sm">*Pflichtfeld</div>
        <button
          type="submit"
          class="bg-[var(--primary-color)] text-white p-2 flex justify-center place-items-center gap-2"
          :disabled="sending"
        >
          <Loader2 v-if="sending" class="w-4 h-4 mr-2 animate-spin" />
          Senden
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.left {
  flex: 1 1 300px;
}
.right {
  flex: 1 1 300px;
}
</style>
