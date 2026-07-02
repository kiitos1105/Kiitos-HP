import type { MetadataRoute } from "next";
import { baseUrl } from "./site-data";

const routes = ["", "/about", "/message", "/service", "/works", "/company", "/history", "/work-room", "/faq", "/news", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-06-23"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
