import BlogsPageClient from "./BlogsPageClient";
import { getBlogPostSummaries } from "@/app/lib/get-blog-posts";
import { buildStaticPageMetadata } from "@/app/lib/seo/page-metadata";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildStaticPageMetadata({ pathnameKey: "/blogs", locale });
}

export default async function BlogPage({ params }) {
  const { locale } = await params;
  const blogSummaries = await getBlogPostSummaries(locale);

  return <BlogsPageClient initialBlogSummaries={blogSummaries} />;
}
