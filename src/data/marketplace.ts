export type OccasionTone = "olive" | "plum" | "sand" | "terracotta";

export type HomeOccasion = {
  description: string;
  id: string;
  label: string;
  tone: OccasionTone;
};

export type HomeVendor = {
  category: string;
  city: string;
  deliveryLabel: string;
  description: string;
  id: string;
  minimumOrderLabel: string;
  name: string;
  slug: string;
};

export type HomeProduct = {
  badge: string;
  id: string;
  name: string;
  priceLabel: string;
  preparationLabel: string;
  summary: string;
  vendorName: string;
};

export const marketplaceHero = {
  eyebrow: "Descubre detalles con entrega local",
  title: "Ocasia se siente como tu app favorita para regalar bonito.",
  description:
    "Explora negocios locales, productos especiales y experiencias cuidadas para cumpleanos, aniversarios, agradecimientos y momentos que importan.",
  searchPlaceholder: "Busca florerias, pasteles, desayunos o regalos",
  quickFilters: ["Entrega hoy", "Cumpleaños", "Desayunos", "Personalizados"],
};

export const homeOccasions: HomeOccasion[] = [
  {
    id: "cumple",
    label: "Cumpleaños",
    description: "Detalles alegres, listos para enviar hoy.",
    tone: "terracotta",
  },
  {
    id: "aniversario",
    label: "Aniversarios",
    description: "Selecciones premium para celebrar en pareja.",
    tone: "plum",
  },
  {
    id: "sorpresa",
    label: "Desayuno sorpresa",
    description: "Canastas, brunch y cafe para empezar bonito.",
    tone: "olive",
  },
  {
    id: "agradecimiento",
    label: "Agradecimientos",
    description: "Regalos cercanos, sobrios y memorables.",
    tone: "sand",
  },
];

export const featuredVendors: HomeVendor[] = [
  {
    id: "vendor-1",
    name: "Flores de Barrio",
    slug: "flores-de-barrio",
    category: "Floreria",
    city: "Toluca",
    deliveryLabel: "Entrega hoy",
    description: "Arreglos calidos con seleccion floral estacional y empaque premium.",
    minimumOrderLabel: "Pedido minimo $250",
  },
  {
    id: "vendor-2",
    name: "Miga Dorada",
    slug: "miga-dorada",
    category: "Pasteleria",
    city: "Metepec",
    deliveryLabel: "Entrega programada",
    description: "Pasteles y mini postres con acabados finos para ocasiones especiales.",
    minimumOrderLabel: "Pedido minimo $320",
  },
  {
    id: "vendor-3",
    name: "Casa Aura",
    slug: "casa-aura",
    category: "Regalos personalizados",
    city: "CDMX",
    deliveryLabel: "Personalizable",
    description: "Gift boxes y detalles con mensaje, branding y presentacion impecable.",
    minimumOrderLabel: "Pedido minimo $280",
  },
];

export const featuredProducts: HomeProduct[] = [
  {
    id: "product-1",
    name: "Ramo Aura Terracota",
    vendorName: "Flores de Barrio",
    summary: "Rosas, lisianthus y follajes suaves en una caja premium.",
    priceLabel: "Desde $890",
    preparationLabel: "Entrega en 2 h",
    badge: "Mas pedido",
  },
  {
    id: "product-2",
    name: "Brunch de Celebracion",
    vendorName: "Casa Aurora",
    summary: "Bandeja completa con cafe, pan dulce, frutas y tarjeta.",
    priceLabel: "Desde $640",
    preparationLabel: "Entrega hoy",
    badge: "Entrega hoy",
  },
  {
    id: "product-3",
    name: "Caja Dulce Signature",
    vendorName: "Miga Dorada",
    summary: "Mini cake, chocolates y mensaje personalizado en tono premium.",
    priceLabel: "Desde $540",
    preparationLabel: "Listo en 3 h",
    badge: "Personalizable",
  },
];
