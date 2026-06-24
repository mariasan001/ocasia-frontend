import type { MetadataRoute } from "next";

import { brand } from "@/data/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.name,
    description: brand.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F2EC",
    theme_color: "#D1633D",
    icons: [
      {
        src: "/img/icono.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
