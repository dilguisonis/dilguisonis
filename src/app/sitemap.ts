import type { MetadataRoute } from "next";
import { LANGS, SITE_URL } from "@/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: `${SITE_URL}/es`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` };
  return LANGS.map((lang) => ({ url: `${SITE_URL}/${lang}`, alternates: { languages } }));
}
