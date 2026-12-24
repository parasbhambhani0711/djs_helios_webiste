import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.djshelios.com";
  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/cars`, lastModified: new Date() },
    { url: `${baseUrl}/subsystems`, lastModified: new Date() },
    { url: `${baseUrl}/legacy-achievements`, lastModified: new Date() },
    { url: `${baseUrl}/gallery`, lastModified: new Date() },
    { url: `${baseUrl}/team`, lastModified: new Date() },
    { url: `${baseUrl}/partners`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
  ];
}