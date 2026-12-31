// app/lib/seo/page-metadata.js
import { seoConfig, blogListingSeoConfig } from "@/i18n/seoConfig";
import { getBaseUrl, getCanonicalUrl } from "@/app/lib/seo/get-canonical";
import { OG_IMAGE_MAP, getOgImageByPathnameKey } from "@/app/lib/og-map";
import {
  buildLocalizedBlogListingPath,
  getBlogServiceInternalPath,
  toCanonicalBlogSegment,
} from "@/app/lib/blog-route-segments";

const BRAND = "DGTLFACE";

// app/[locale]/layout.js başlığın sonuna "| DGTLFACE" ekliyor.
// Marka başlıkta zaten geçiyorsa ikinci kez eklenmesin diye absolute kullanılır.
function resolveTitle(title) {
  return title.includes(BRAND) ? { absolute: title } : title;
}

function buildMetadata({ locale, seo, canonical, languages, ogKey }) {
  const base = getBaseUrl();
  // Sayfanın kendi paylaşım görseli yoksa ana sayfa görseli kullanılır.
  const ogPath = getOgImageByPathnameKey(OG_IMAGE_MAP[ogKey] ? ogKey : "/", locale);
  const ogImage = new URL(ogPath, base).toString();
  const { title, description } = seo;

  return {
    metadataBase: new URL(base),
    title: resolveTitle(title),
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: BRAND,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      locale: locale === "tr" ? "tr_TR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// Hakkımızda, İletişim, Blog ana sayfası gibi i18n/routing.js'te tanımlı sayfalar
export function buildStaticPageMetadata({ pathnameKey, locale }) {
  const seo = seoConfig[pathnameKey]?.[locale];
  if (!seo) return {};

  return buildMetadata({
    locale,
    seo,
    canonical: getCanonicalUrl(pathnameKey, locale),
    languages: {
      tr: getCanonicalUrl(pathnameKey, "tr"),
      en: getCanonicalUrl(pathnameKey, "en"),
    },
    ogKey: pathnameKey,
  });
}

// Blog kategori listeleri: /tr/seo/bloglar, /en/hotel/bloglar ...
export function buildBlogListingMetadata({ segment, locale }) {
  const canonicalSegment = toCanonicalBlogSegment(segment);
  const seo = blogListingSeoConfig[canonicalSegment]?.[locale];
  if (!seo) return {};

  const toUrl = (targetLocale) =>
    new URL(
      buildLocalizedBlogListingPath({ locale: targetLocale, segment: canonicalSegment }),
      getBaseUrl()
    ).toString();

  return buildMetadata({
    locale,
    seo,
    canonical: toUrl(locale),
    languages: { tr: toUrl("tr"), en: toUrl("en") },
    ogKey: getBlogServiceInternalPath(canonicalSegment),
  });
}
