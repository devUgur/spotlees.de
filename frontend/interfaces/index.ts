export interface NavLink {
  name: string;
  to: string;
  dropdowns?: DropdownItem[];
  img?: string;
}

interface DropdownItem {
  name: string;
  to: string;
  img?: string;
}
