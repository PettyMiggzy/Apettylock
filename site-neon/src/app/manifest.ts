import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "A Petty Locksmith",
    short_name: "Petty Lock",
    description: "Locked out? Couldn't be us. Car & house lockouts around Indianapolis.",
    start_url: "/",
    display: "standalone",
    background_color: "#07060a",
    theme_color: "#07060a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
