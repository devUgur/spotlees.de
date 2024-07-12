import { defineStore } from "pinia";
import { ref } from "vue";
import type { NavLink } from "@/interfaces";
import Services from "@/assets/json/Services.json";
export const useTopnavStore = defineStore({
  id: "topnav-store",
  state: () => {
    return {
      sticky: ref(false),
      dropdownIsOpen: ref(false),
      dropdownContent: ref<NavLink[] | null>(),
      menuIsOpen: ref(false),
      links: [
        { name: "Start", to: "/" },
        {
          name: "Leistungen",
          to: "/leistungen",
          dropdowns: Services,
        },
        { name: "Über Uns", to: "/ueber-uns" },
        { name: "Kontakt", to: "/kontakt" },
      ],
    };
  },
  getters: {
    getDropdownIsOpen: (state: any): boolean => state.dropdownIsOpen,
    getDropdownContent: (state: any): NavLink => state.dropdownContent,
    getMenuIsOpen: (state: any): boolean => state.menuIsOpen,
    isSticky: (state: any): boolean => state.sticky,
    getLinks: (state: any): any[] => state.links,
  },
  actions: {
    init() {
      window.addEventListener("scroll", () => {
        this.handleScroll();
      });
    },
    handleDropdown(dropdown: any) {
      this.dropdownContent = null;
      if (dropdown.dropdowns) {
        //console.log(dropdown);
        this.dropdownContent = dropdown;
        this.dropdownIsOpen = true;
      } else {
        this.dropdownIsOpen = false;
      }
    },
    handleScroll() {
      const currentScrollY = window.scrollY;
      const topOffset = 80;
      this.sticky = currentScrollY > topOffset;
    },
    closeDropdown() {
      this.dropdownContent = null;
      this.dropdownIsOpen = false;
    },
    toggleDropdown() {
      this.dropdownIsOpen = !this.dropdownIsOpen;
    },
    closeMenu() {
      this.menuIsOpen = false;
    },
    toggleMenu() {
      this.menuIsOpen = !this.menuIsOpen;
    },
  },
});
