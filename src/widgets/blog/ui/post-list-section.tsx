"use client";

import { useState, useMemo, useCallback, memo, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BlogSearch } from "@/features/blog-search/ui/blog-search";
import { PostCard } from "@/entities/post/ui/post-card";
import { blogListHref } from "@/entities/post/lib/blog-href";
import { Button } from "@/shared/ui/button";
import { badgeVariants } from "@/shared/ui/badge";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { cn } from "@/shared/lib/utils";
import type { Post } from "@/entities/post/model/types";

// 헤더 컴포넌트 - 정적 콘텐츠이므로 메모이제이션
const BlogHeader = memo(function BlogHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
      <p className="text-muted-foreground text-lg">
        일하면서 재 보고 고친 것과 만들면서 배운 것을 적습니다.
      </p>
    </motion.div>
  );
});

interface PostListSectionProps {
  initialPosts: Post[];
  currentPage: number;
  totalPages: number;
  selectedTag?: string;
  allTags: string[];
  allPosts?: Post[]; // 검색어가 있을 때 사용할 모든 포스트
}

const PAGE_SIZE = 5;

const scrollTop = () => setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);

/*
 * 쪽 단추. 검색 중이 아니면 쪽 주소(/blog/page/2 등)로 가는 링크라서 미리 만들어 둔 페이지가 바로 열리고,
 * 검색 엔진도 다음 쪽을 따라갈 수 있다. 검색 중에는 받은 목록 안에서만 쪽을 넘긴다.
 */
function PageControl({
  page,
  tag,
  searching,
  onSearchPage,
  active = false,
  disabled = false,
  className,
  children,
}: {
  page: number;
  tag?: string;
  searching: boolean;
  onSearchPage: (page: number) => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const variant = active ? "default" : "outline";
  if (disabled) {
    return (
      <Button variant={variant} size="sm" disabled className={className}>
        {children}
      </Button>
    );
  }
  if (searching) {
    return (
      <Button variant={variant} size="sm" className={className} onClick={() => onSearchPage(page)}>
        {children}
      </Button>
    );
  }
  return (
    <Button asChild variant={variant} size="sm" className={className}>
      <Link href={blogListHref({ page, tag })} aria-current={active ? "page" : undefined}>
        {children}
      </Link>
    </Button>
  );
}

export function PostListSection({ initialPosts, currentPage, totalPages, selectedTag, allTags, allPosts }: PostListSectionProps) {
  const [search, setSearch] = useState("");
  const [searchPage, setSearchPage] = useState(1);

  // 검색어 debounce (300ms 지연)
  const debouncedSearch = useDebounce(search, 300);

  // 검색어를 새로 넣거나 지우면 검색 결과의 1쪽부터 보여 준다
  const handleSearchChange = useCallback((value: string) => {
    setSearch((prevSearch) => {
      if (prevSearch.trim().length === 0 && value.trim().length > 0) {
        setSearchPage(1);
      } else if (value.trim().length === 0) {
        setSearchPage(1);
      }
      return value;
    });
  }, []);

  useEffect(() => {
    if (debouncedSearch.trim().length > 0 && search.trim().length > 0) {
      setSearchPage(1);
    }
  }, [debouncedSearch, search]);

  // 검색어가 있을 때는 allPosts(선택한 태그 안의 전체 글)에서 찾고, 없을 때는 이 쪽의 글만 보여 준다
  const postsToFilter = useMemo(() => {
    return debouncedSearch.trim().length > 0 && allPosts ? allPosts : initialPosts;
  }, [debouncedSearch, allPosts, initialPosts]);

  const filteredPosts = useMemo(() => {
    if (!debouncedSearch.trim()) return postsToFilter;

    const searchLower = debouncedSearch.toLowerCase();
    return postsToFilter.filter(post => {
      const matchTitle = post.title.toLowerCase().includes(searchLower);
      const matchCategory = post.category?.toLowerCase().includes(searchLower) || false;
      const matchExcerpt = post.excerpt?.toLowerCase().includes(searchLower) || false;
      const matchTags = post.tags?.some(tag => tag.toLowerCase().includes(searchLower)) || false;

      return matchTitle || matchCategory || matchExcerpt || matchTags;
    });
  }, [postsToFilter, debouncedSearch]);

  // 검색 중에는 찾은 글 안에서 쪽을 나누고, 아니면 주소의 쪽 번호를 따른다
  const hasSearchQuery = debouncedSearch.trim().length > 0;

  const { paginatedFilteredPosts, effectiveTotalPages, effectiveCurrentPage } = useMemo(() => {
    const searchTotalPages = Math.ceil(filteredPosts.length / PAGE_SIZE);
    const searchCurrentPage = hasSearchQuery ? searchPage : currentPage;
    const start = (searchCurrentPage - 1) * PAGE_SIZE;
    return {
      paginatedFilteredPosts: hasSearchQuery ? filteredPosts.slice(start, start + PAGE_SIZE) : filteredPosts,
      effectiveTotalPages: hasSearchQuery ? searchTotalPages : totalPages,
      effectiveCurrentPage: searchCurrentPage,
    };
  }, [filteredPosts, hasSearchQuery, searchPage, currentPage, totalPages]);

  const goSearchPage = useCallback((page: number) => {
    setSearchPage(page);
    scrollTop();
  }, []);

  // 헤더와 검색창을 useMemo로 메모이제이션하여 불필요한 리렌더링 방지
  const headerMemo = useMemo(() => <BlogHeader />, []);
  const searchMemo = useMemo(
    () => <BlogSearch value={search} onChange={handleSearchChange} />,
    [search, handleSearchChange]
  );

  const control = { tag: selectedTag, searching: hasSearchQuery, onSearchPage: goSearchPage };

  return (
    <section className="space-y-8 min-h-[60vh]">
      {headerMemo}

      {searchMemo}

      {/* 모든 태그 목록. 태그마다 /blog/tag/[tag] 로 가는 링크이고, 선택한 태그를 다시 누르면 전체 목록으로 돌아간다 */}
      {allTags.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h2 className="text-sm font-semibold text-muted-foreground">태그로 필터링</h2>
            {selectedTag && (
              <Link
                href={blogListHref()}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 self-start sm:self-auto touch-manipulation rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                필터 초기화
              </Link>
            )}
          </div>
          <div className="flex flex-wrap gap-2 -mx-1 px-1">
            {allTags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <Link
                  key={tag}
                  href={isSelected ? blogListHref() : blogListHref({ tag })}
                  // 태그가 40개쯤이라 화면에 보일 때 한꺼번에 미리 받지 않는다. 미리 만든 정적 페이지라 눌러도 금방 열린다.
                  prefetch={false}
                  aria-current={isSelected ? "page" : undefined}
                  className={cn(
                    badgeVariants({ variant: isSelected ? "default" : "gray" }),
                    "px-3 py-2 text-sm font-normal transition-all touch-manipulation min-h-[2.5rem] flex items-center",
                    isSelected
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80"
                      : "hover:bg-primary/10 hover:text-primary active:bg-primary/20",
                  )}
                >
                  {tag}
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {paginatedFilteredPosts.length > 0 ? (
            paginatedFilteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <PostCard post={post} />
                <div className="h-px bg-border/40 my-2" />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-muted-foreground"
            >
              검색 결과가 없습니다.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 페이지네이션 */}
      {effectiveTotalPages > 1 && (
        <nav aria-label="쪽 이동" className="flex items-center justify-center gap-2 pt-8">
          <PageControl
            {...control}
            page={effectiveCurrentPage - 1}
            disabled={effectiveCurrentPage === 1}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            이전
          </PageControl>

          <div className="flex items-center gap-1">
            {Array.from({ length: effectiveTotalPages }, (_, i) => i + 1).map((page) => {
              // 현재 쪽 주변 2쪽씩만 표시
              if (
                page === 1 ||
                page === effectiveTotalPages ||
                (page >= effectiveCurrentPage - 2 && page <= effectiveCurrentPage + 2)
              ) {
                return (
                  <PageControl
                    key={page}
                    {...control}
                    page={page}
                    active={effectiveCurrentPage === page}
                    className="min-w-[2.5rem]"
                  >
                    {page}
                  </PageControl>
                );
              } else if (
                page === effectiveCurrentPage - 3 ||
                page === effectiveCurrentPage + 3
              ) {
                return (
                  <span key={page} className="px-2 text-muted-foreground">
                    ...
                  </span>
                );
              }
              return null;
            })}
          </div>

          <PageControl
            {...control}
            page={effectiveCurrentPage + 1}
            disabled={effectiveCurrentPage === effectiveTotalPages}
            className="gap-1"
          >
            다음
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </PageControl>
        </nav>
      )}
    </section>
  );
}
