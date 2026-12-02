import { industries } from "./generated/industries";
import { brands } from "./generated/brands";
import { metrics } from "./generated/metrics";
import { faq } from "./generated/faq";
import { site } from "./generated/site";

export type Industry = {
  slug: string;
  title: string;
  strapline: string;
  summary: string;
  h1: string;
  spotlight: string;
  stats: string;
};

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  industry: string;
  city: string;
  verified: boolean;
  status: string;
  summary: string;
  description: string;
  audience: string;
  collaboration: string;
  websiteUrl: string;
  websiteLabel: string;
  accents: string[];
};

export type Metric = {
  value: string;
  label: string;
  note: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  baseUrl: string;
  region: string;
};

export function getIndustries(): Industry[] {
  return industries as unknown as Industry[];
}

export function getIndustryBySlug(slug: string) {
  return getIndustries().find((item) => item.slug === slug);
}

export function getBrands(): Brand[] {
  return brands as unknown as Brand[];
}

export function getBrandBySlug(slug: string) {
  return getBrands().find((item) => item.slug === slug);
}

export function getBrandsByIndustry(industry: string) {
  return getBrands().filter((item) => item.industry === industry);
}

export function getBrandCountByIndustry(industry: string) {
  return getBrandsByIndustry(industry).length;
}

export function getMetrics(): Metric[] {
  return metrics as unknown as Metric[];
}

export function getFaq(): FAQ[] {
  return faq as unknown as FAQ[];
}

export function getSiteConfig(): SiteConfig {
  return site as unknown as SiteConfig;
}
