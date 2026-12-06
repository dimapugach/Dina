import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Dina Griman — Licensed Insurance Broker", short_name: "Dina Griman", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#10243A", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
