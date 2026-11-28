import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brew & Bloom Coffee Roasters",
    short_name: "Brew & Bloom",
    description: "Small-batch specialty coffee roasted every Tuesday.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3ecdd",
    theme_color: "#ff6c2f",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
