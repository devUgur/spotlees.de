<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
</script>
<template>
  <div class="container flex w-full">
    <div class="w-full flex flex-col gap-8">
      <p class="text-center font-bold text-xl">
        Gerne überzeugen wir auch Sie von der Qualität unserer professionellen
        Objektbetreuung.
      </p>
      <p>
        Bei Interesse stehen wir Ihnen für ein persönliches Gespräch inklusive
        Objektbegehung zur Verfügung. Wir erstellen Ihnen gerne ein
        unverbindliches Angebot, das Ihren spezifischen Bedürfnissen und
        Wünschen entspricht. Spotlees Facility Management zeichnet sich aus
        durch:
      </p>
      <div class="flex justify-center flex-wrap gap-8">
        <div class="left max-w-[420px] lg:text-right flex flex-col gap-4">
          <div>
            <h5 class="font-bold">KUNDENNÄHE</h5>
            <p>
              Wir verstehen die Interessen, Wünsche und Bedürfnisse unserer
              Kunden und sind rund um die Uhr, an jedem Tag im Jahr, für sie da.
            </p>
          </div>
          <div>
            <h5 class="font-bold">KOMPETENZ</h5>
            <p>
              Unsere Mitarbeiter verfügen über fundierte Ausbildungen und sind
              stets auf dem neuesten Stand in Bezug auf fachlich-handwerkliche,
              gesetzliche, umwelttechnische und technische Entwicklungen.
            </p>
          </div>
          <div>
            <h5 class="font-bold">FLEXIBILITÄT</h5>
            <p>
              Wir sind offen für die Anliegen und Wünsche unserer Kunden und
              bieten neben maßgeschneiderten Betreuungskonzepten auch weitere
              kundenorientierte Produkte und flexible Dienstleistungen an.
            </p>
          </div>
          <div>
            <h5 class="font-bold">TRANSPARENZ</h5>
            <p>
              Vertrauen ist die Basis unserer langjährigen Partnerschaften. Wir
              legen großen Wert auf offene Kommunikation und klare,
              nachvollziehbare Aktivitäten.
            </p>
          </div>
          <div>
            <h5 class="font-bold">SICHERHEIT</h5>
            <p>
              Zum Schutz unserer Kunden und unseres eigenen Teams haben wir
              umfassende Berufshaftpflicht- und
              Vermögensschadenshaftpflichtversicherungen abgeschlossen.
            </p>
          </div>
        </div>
        <div class="right max-w-[420px]">
          <NuxtImg class="rounded-2xl" src="/webp/about02.webp"></NuxtImg>
        </div>
      </div>
      <div class="flex justify-center place-items-center">
        <NuxtLink class="underline font-bold" to="/kontakt"
          >Jetzt online kontakt aufnehmen</NuxtLink
        >
        <ChevronRight
          class="text-[var(--primary-color)] size-5 mt-1"
        ></ChevronRight>
      </div>
      <div class="lg:text-center flex flex-col gap-2">
        <p>
          Die Grundsätze unseres Handelns bei Spotlees Facility Management sind
          klar definiert:
        </p>
        <p>
          Unsere Kunden stehen im Mittelpunkt. Wir verstehen und erfüllen ihre
          spezifischen Anforderungen und streben langfristige Partnerschaften
          an. Durch maßgeschneiderte Lösungen entlasten wir unsere Kunden und
          ermöglichen es ihnen, sich auf ihr Kerngeschäft zu konzentrieren.
          Unsere Dienstleistungen sind darauf ausgerichtet, echten Mehrwert und
          höchste Zufriedenheit zu schaffen.
        </p>
        <p>
          Unser Qualitäts- und Umweltmanagement ist ein wesentlicher Bestandteil
          unseres Erfolgs. Wir streben kontinuierlich nach Verbesserung und
          setzen auf qualitativ hochwertige Leistungen sowie einen
          verantwortungsvollen Umgang mit der Umwelt.
        </p>
        <p>
          Wir fördern eine Unternehmenskultur, die auf Initiative,
          Leistungsbereitschaft und Respekt basiert. Jeder Mitarbeiter bei
          Spotlees Facility Management trägt dazu bei, eine Atmosphäre der
          Toleranz und Achtung zu schaffen.
        </p>
        <p>
          Unser Ziel ist es, einen angemessenen Gewinn zu erwirtschaften, um
          nachhaltig investieren zu können und Arbeitsplätze zu sichern.
        </p>
        <p>
          Lassen Sie sich von unseren Leistungen überzeugen! Gerne stehen wir
          für weitere Informationen und ein persönliches Gespräch zur Verfügung.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
img {
  user-select: none;
  -webkit-filter: grayscale(100%);
}

.right {
  flex: 1 1 300px;
}
</style>
