import { getBrands } from "@/lib/content";
import type { Brand, Industry } from "@/lib/content";

export const photos = {
  hero: "/images/hero.jpg",
  about: "/images/about.jpg",
  cta: "/images/cta.jpg",
  fashion: [
    "/images/fashion-1.jpg",
    "/images/fashion-2.jpg",
    "/images/fashion-3.jpg",
    "/images/fashion-4.jpg",
  ],
  gastronomy: [
    "/images/gastronomy-1.jpg",
    "/images/gastronomy-2.jpg",
    "/images/gastronomy-3.jpg",
    "/images/gastronomy-4.jpg",
  ],
  music: [
    "/images/music-1.jpg",
    "/images/music-2.jpg",
    "/images/music-3.jpg",
    "/images/music-4.jpg",
  ],
};

const industryPhotos: Record<string, string[]> = {
  moda: photos.fashion,
  gastronomy: photos.gastronomy,
  music: photos.music,
};

const gradients = [
  "linear-gradient(135deg, #a50074 0%, #e63811 100%)",
  "linear-gradient(135deg, #f59007 0%, #d75bc5 100%)",
  "linear-gradient(135deg, #121212 0%, #a50074 100%)",
  "linear-gradient(135deg, #d75bc5 0%, #a50074 100%)",
  "linear-gradient(135deg, #e63811 0%, #f59007 100%)",
  "linear-gradient(135deg, #121212 0%, #e63811 100%)",
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getBrandPhoto(brand: Brand) {
  const set = industryPhotos[brand.industry] ?? photos.fashion;
  const siblings = getBrands().filter((item) => item.industry === brand.industry);
  const index = siblings.findIndex((item) => item.slug === brand.slug);

  return set[(index >= 0 ? index : hashString(brand.slug)) % set.length];
}

export function getBrandGradient(brand: Brand) {
  return gradients[hashString(brand.slug) % gradients.length];
}

export function getIndustryPhoto(industry: Industry, index = 0) {
  const set = industryPhotos[industry.slug] ?? photos.fashion;
  return set[index % set.length];
}

export function getIndustryAltPhoto(industry: Industry, index = 0) {
  const set = industryPhotos[industry.slug] ?? photos.fashion;
  return set[(index + 1) % set.length];
}
