export type NavigationItem = {
  href: string;
  key: "explorar" | "home" | "ingresar" | "vendor";
  label: string;
};

export const primaryNavigation: NavigationItem[] = [
  { href: "/", key: "home", label: "Inicio" },
  { href: "/marketplace", key: "explorar", label: "Explorar" },
  { href: "/vendor", key: "vendor", label: "Vender" },
  { href: "/auth", key: "ingresar", label: "Ingresar" },
];

export const bottomNavigation: NavigationItem[] = [
  { href: "/", key: "home", label: "Inicio" },
  { href: "/marketplace", key: "explorar", label: "Explorar" },
  { href: "/vendor", key: "vendor", label: "Vender" },
  { href: "/auth", key: "ingresar", label: "Cuenta" },
];
