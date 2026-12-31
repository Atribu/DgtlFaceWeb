import { FAQ_MAP } from "@/app/[locale]/(faq)/faqMap";
import { FAQ_SLUG_DEPT_SEGMENT_MAP } from "@/app/[locale]/faqRouteMap";

const ROOT_FAQ_SLUG_MAP = {
  sss: { tr: "sss", en: "faq" },
  faq: { tr: "sss", en: "faq" },
  "hizmetlerimiz-sss": { tr: "hizmetlerimiz-sss", en: "services-faq" },
  "services-faq": { tr: "hizmetlerimiz-sss", en: "services-faq" },
};

const TR_FAQ_SLUG_ALIAS_TO_INTERNAL = {
  "bakim-destek-sss": "bakim-ve-destek-sss",
  "otel-sosyalmedya-sss": "sosyal-medya-sss",
  "yerel-seo-sss": "local-seo-sss",
};

const TR_FAQ_INTERNAL_TO_PUBLIC = {
  "local-seo-sss": "yerel-seo-sss",
};

const TR_HOTEL_FAQ_INTERNAL_TO_PUBLIC = {
  "otel-seo-sss": "seo-sss",
  "otel-reklam-sss": "reklam-yonetimi-sss",
  "otel-ota-sss": "ota-yonetimi-sss",
  "otel-pms-sss": "pms-entegrasyonu-sss",
  "otel-cagrimerkezi-sss": "cagri-merkezi-sss",
};

const TR_HOTEL_FAQ_PUBLIC_TO_INTERNAL = {
  "seo-sss": "otel-seo-sss",
  "sosyal-medya-sss": "sosyal-medya-sss",
  "reklam-yonetimi-sss": "otel-reklam-sss",
  "ota-yonetimi-sss": "otel-ota-sss",
  "pms-entegrasyonu-sss": "otel-pms-sss",
  "cagri-merkezi-sss": "otel-cagrimerkezi-sss",
  "otel-seo-sss": "otel-seo-sss",
  "otel-reklam-sss": "otel-reklam-sss",
  "otel-ota-sss": "otel-ota-sss",
  "otel-pms-sss": "otel-pms-sss",
  "otel-cagrimerkezi-sss": "otel-cagrimerkezi-sss",
  "otel-sosyalmedya-sss": "sosyal-medya-sss",
};

function cleanFaqSlug(input) {
  return String(input || "").replace(/^\/+/, "");
}

function getFaqInternalSlug(slug, locale) {
  const cleanedSlug = cleanFaqSlug(slug);
  const rootMappedSlug = ROOT_FAQ_SLUG_MAP[cleanedSlug]?.[locale];

  if (rootMappedSlug) return rootMappedSlug;

  if (locale === "tr" && TR_FAQ_SLUG_ALIAS_TO_INTERNAL[cleanedSlug]) {
    return TR_FAQ_SLUG_ALIAS_TO_INTERNAL[cleanedSlug];
  }

  const namespace = FAQ_MAP?.[cleanedSlug];
  if (!namespace) return cleanedSlug;

  return findFaqSlugByNamespace(namespace, locale) || cleanedSlug;
}

function getFaqPublicSlug(slug, locale, deptSegment = null) {
  if (locale !== "tr") return resolveFaqContentSlug(slug, locale, deptSegment);

  const internalSlug = getFaqInternalSlug(slug, locale);

  const resolvedDeptSegment =
    deptSegment || FAQ_SLUG_DEPT_SEGMENT_MAP?.[locale]?.[internalSlug];

  if (resolvedDeptSegment === "otel") {
    return TR_HOTEL_FAQ_INTERNAL_TO_PUBLIC[internalSlug] || internalSlug;
  }

  if (TR_FAQ_INTERNAL_TO_PUBLIC[internalSlug]) {
    return TR_FAQ_INTERNAL_TO_PUBLIC[internalSlug];
  }

  return internalSlug;
}

export function findFaqSlugByNamespace(ns, locale) {
  if (!ns) return null;

  const suffix = locale === "en" ? "-faq" : "-sss";

  return (
    Object.keys(FAQ_MAP || {}).find(
      (slug) => FAQ_MAP[slug] === ns && slug.endsWith(suffix)
    ) || null
  );
}

export function getFaqLocaleSlug(slug, locale) {
  return getFaqInternalSlug(slug, locale);
}

export function getFaqDeptSegment(slug, locale) {
  const localizedSlug = getFaqLocaleSlug(slug, locale);
  return FAQ_SLUG_DEPT_SEGMENT_MAP?.[locale]?.[localizedSlug] || null;
}

export function isFaqDetailSlug(slug, locale) {
  return Boolean(getFaqDeptSegment(slug, locale));
}

export function getFaqIndexHref(locale) {
  return `/${locale}/${locale === "en" ? "faq" : "sss"}`;
}

export function getServicesFaqHref(locale) {
  return `/${locale}/${locale === "en" ? "services-faq" : "hizmetlerimiz-sss"}`;
}

// Türkçe adreste görünen slug'ı (ör. otel/ota-yonetimi-sss) FAQ_MAP'teki adına çevirir.
function toInternalTrSlug(slug, deptSegment) {
  const cleanedSlug = cleanFaqSlug(slug);
  const internalSlug = TR_FAQ_SLUG_ALIAS_TO_INTERNAL[cleanedSlug] || cleanedSlug;

  return deptSegment === "otel"
    ? TR_HOTEL_FAQ_PUBLIC_TO_INTERNAL[internalSlug] || internalSlug
    : internalSlug;
}

export function resolveFaqContentSlug(slug, locale, deptSegment = null) {
  // /en/otel/ota-yonetimi-sss gibi karışık adresler İngilizce karşılığını bulabilsin.
  if (locale === "en" && /-sss$/.test(cleanFaqSlug(slug))) {
    return getFaqInternalSlug(toInternalTrSlug(slug, deptSegment), locale);
  }

  const internalSlug = getFaqInternalSlug(slug, locale);

  if (locale === "tr" && deptSegment === "otel") {
    return TR_HOTEL_FAQ_PUBLIC_TO_INTERNAL[internalSlug] || internalSlug;
  }

  return internalSlug;
}

export function buildFaqHrefBySlug(slug, locale, deptSegment = null) {
  const internalSlug = resolveFaqContentSlug(slug, locale, deptSegment);
  const localizedSlug = getFaqPublicSlug(slug, locale, deptSegment);

  if (localizedSlug === "sss" || localizedSlug === "faq") {
    return getFaqIndexHref(locale);
  }

  if (
    localizedSlug === "hizmetlerimiz-sss" ||
    localizedSlug === "services-faq"
  ) {
    return getServicesFaqHref(locale);
  }

  const resolvedDeptSegment =
    deptSegment || FAQ_SLUG_DEPT_SEGMENT_MAP?.[locale]?.[internalSlug];

  if (resolvedDeptSegment) {
    return `/${locale}/${resolvedDeptSegment}/${localizedSlug}`;
  }

  return `/${locale}/${localizedSlug}`;
}
