import { notFound } from "next/navigation";
import { PostDetailSection } from "@/widgets/blog/ui/post-detail-section";
import { getAllPostSlugs } from "@/entities/post/api/get-all-post-slugs";
import { getPostBySlug } from "@/entities/post/api/get-post-by-slug";
import { SITE_URL, SITE_NAME, SITE_LOCALE, TWITTER_HANDLE } from "@/shared/config/site";
import { postTitle } from "@/entities/post/lib/post-title";
import { PROFILE } from "@/shared/config/profile";

// 개발 환경에서는 캐시 없이 최신 데이터 사용, 프로덕션에서는 60초 ISR
export const revalidate = 60;

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// 1. SSG를 위한 정적 경로 생성 (Next 15: 반환 형태는 동일)
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

// 2. 메타데이터 생성 (Next 15: params 는 Promise)
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const ogImage = post.thumbnail_url
    ? `${SITE_URL}${post.thumbnail_url}`
    : `${SITE_URL}/opengraph-image`;

  return {
    title: postTitle(post),
    description: post.excerpt || postTitle(post),
    keywords: post.tags || [],
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: postTitle(post),
      description: post.excerpt || postTitle(post),
      url: postUrl,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: "article",
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at || post.published_at || post.created_at,
      authors: [PROFILE.name],
      tags: post.tags || [],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: postTitle(post),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: postTitle(post),
      description: post.excerpt || postTitle(post),
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

// 3. 페이지 렌더링 (Next 15: params 는 Promise)
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const ogImage = post.thumbnail_url
    ? `${SITE_URL}${post.thumbnail_url}`
    : `${SITE_URL}/opengraph-image`;

  // BlogPosting JSON-LD 구조화된 데이터
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: postTitle(post),
    description: post.excerpt || postTitle(post),
    image: ogImage,
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at || post.created_at,
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    keywords: post.tags?.join(", ") || "",
    articleSection: "Blog",
    inLanguage: "ko-KR",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: postTitle(post),
        item: postUrl,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD 구조화된 데이터 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PostDetailSection post={post} />
    </>
  );
}