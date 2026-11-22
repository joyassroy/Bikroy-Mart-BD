"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal, PackageSearch } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { useLanguage } from "@/i18n/LanguageContext";
import api from "@/lib/axios";
import useDistrict from "@/helper/useDistrict";

const PAGE_SIZE = 12;
const INITIAL_PAGES = 2;

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("newest");
  const [activeCategory, setActiveCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextPage, setNextPage] = useState(INITIAL_PAGES + 1);
  const [hasMore, setHasMore] = useState(false);
  const { t, language } = useLanguage();
  const district = useDistrict();

  const sentinelRef = useRef(null);
  const fetchIdRef = useRef(0);
  const loadingMoreRef = useRef(false);
  const featuredModeRef = useRef(false);
  const totalPagesRef = useRef(1);

  const tabs = [
    { label: t.featured, value: "featured" },
    { label: t.newest, value: "newest" },
    { label: t.priceLowHigh, value: "price-low" },
    { label: t.priceHighLow, value: "price-high" },
  ];

  const categoryName = (cat) =>
    language === "bn" ? cat.nameBn || cat.name : cat.name;

  useEffect(() => {
    api.get("/categories")
      .then((res) => setCategories(res.data.data || []))
      .catch((err) => {
        console.error(err);
        setCategories([]);
      });
  }, []);

  const buildParams = useCallback(
    (useFeatured, page) => {
      const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
      if (district) params.set("district", district);
      if (activeCategory !== "all") params.set("category", activeCategory);
      if (useFeatured) {
        params.set("featured", "true");
        params.set("sort", "newest");
      } else if (activeTab !== "featured") {
        params.set("sort", activeTab);
      }
      return params;
    },
    [activeCategory, activeTab, district]
  );

  const fetchPage = useCallback(
    async (page, useFeatured) => {
      const res = await api.get(`/products?${buildParams(useFeatured, page).toString()}`);
      return { data: res.data.data || [], pagination: res.data.pagination || {} };
    },
    [buildParams]
  );

  const loadInitial = useCallback(async () => {
    const fetchId = ++fetchIdRef.current;
    const startFeatured = activeTab === "featured";
    featuredModeRef.current = startFeatured;
    loadingMoreRef.current = false;

    setLoading(true);
    setLoadingMore(false);
    setProducts([]);
    setTotal(0);
    setNextPage(INITIAL_PAGES + 1);
    setHasMore(false);
    totalPagesRef.current = 1;

    try {
      let pages = await Promise.all(
        Array.from({ length: INITIAL_PAGES }, (_, index) => fetchPage(index + 1, startFeatured))
      );

      let data = pages.flatMap((page) => page.data);
      let pagination = pages[0]?.pagination || {};

      if (
        startFeatured &&
        activeCategory !== "all" &&
        data.length === 0 &&
        fetchId === fetchIdRef.current
      ) {
        featuredModeRef.current = false;
        pages = await Promise.all(
          Array.from({ length: INITIAL_PAGES }, (_, index) => fetchPage(index + 1, false))
        );
        data = pages.flatMap((page) => page.data);
        pagination = pages[0]?.pagination || {};
      }

      if (fetchId !== fetchIdRef.current) return;

      const seen = new Set();
      const unique = data.filter((product) => {
        if (seen.has(product.id)) return false;
        seen.add(product.id);
        return true;
      });
      const next = INITIAL_PAGES + 1;

      setProducts(unique);
      setTotal(pagination.total ?? unique.length);
      totalPagesRef.current =
        pagination.totalPages || Math.ceil((pagination.total ?? unique.length) / PAGE_SIZE) || 1;
      setNextPage(next);
      setHasMore(next <= totalPagesRef.current);
    } catch (err) {
      console.error(err);
      if (fetchId !== fetchIdRef.current) return;
      setProducts([
        { id: "1", name: "Brooke Bond Taaza Tea 400gm", price: 250, images: ["🍵"] },
        { id: "2", name: "ACI Pure Salt 1kg", price: 42, images: ["🧂"] },
        { id: "3", name: "Pran Muri 250gm", price: 40, images: ["🍘"] },
        { id: "4", name: "Wheel Laundry Soap 125gm", price: 30, dealPrice: 29, images: ["🧼"], badge: "OFF" },
        { id: "5", name: "Vim Dish Wash Bar 300gm", price: 40, images: ["🫧"] },
        { id: "6", name: "Dano Daily Pusti Milk 500gm", price: 400, dealPrice: 380, images: ["🥛"], badge: "5% OFF" },
      ]);
      setTotal(6);
      totalPagesRef.current = 1;
      setHasMore(false);
    } finally {
      if (fetchId === fetchIdRef.current) setLoading(false);
    }
  }, [activeCategory, activeTab, fetchPage]);

  const loadMore = useCallback(async () => {
    if (loading || loadingMoreRef.current || !hasMore || nextPage > totalPagesRef.current) return;

    const fetchId = fetchIdRef.current;
    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const { data, pagination } = await fetchPage(nextPage, featuredModeRef.current);
      if (fetchId !== fetchIdRef.current) return;

      if (pagination?.totalPages) totalPagesRef.current = pagination.totalPages;
      if (pagination?.total !== undefined) setTotal(pagination.total);

      setProducts((prev) => {
        const seen = new Set(prev.map((product) => product.id));
        const unique = data.filter((product) => {
          if (seen.has(product.id)) return false;
          seen.add(product.id);
          return true;
        });
        return [...prev, ...unique];
      });

      const next = nextPage + 1;
      setNextPage(next);
      setHasMore(next <= totalPagesRef.current);
    } catch (err) {
      console.error(err);
      if (fetchId === fetchIdRef.current) setHasMore(false);
    } finally {
      loadingMoreRef.current = false;
      if (fetchId === fetchIdRef.current) setLoadingMore(false);
    }
  }, [fetchPage, hasMore, loading, nextPage]);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadMore, loading]);

  const categoryPill = (active) =>
    `px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap flex-shrink-0 border transition-all duration-200 ${
      active
        ? "bg-gradient-to-r from-[#EC008C] to-[#C40074] text-white border-transparent shadow-[0_4px_12px_rgba(236,0,140,0.35)]"
        : "bg-white text-[#364152] border-[#E5E7EB] hover:border-[#EC008C]/50 hover:text-[#EC008C] hover:shadow-sm"
    }`;

  const sortPill = (active) =>
    `px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap flex-shrink-0 border transition-all duration-200 ${
      active
        ? "bg-[#00215B] text-white border-[#00215B] shadow-sm"
        : "bg-white text-[#667085] border-[#E5E7EB] hover:border-[#00215B]/40 hover:text-[#00215B]"
    }`;

  const shopHref = activeCategory === "all" ? "/shop" : `/shop?category=${activeCategory}`;

  return (
    <section className="max-w-[1200px] mx-auto mt-3 md:mt-6 pb-20 lg:pb-10 px-2 sm:px-0">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#181717] flex items-center gap-2">
          <span className="w-1.5 h-5 sm:h-6 rounded-full bg-gradient-to-b from-[#EC008C] to-[#00215B]" />
          {t.browseProducts}
        </h2>
        <Link
          href={shopHref}
          className="flex items-center gap-0.5 text-xs sm:text-sm font-semibold text-[#EC008C] hover:text-[#C40074] transition-colors"
        >
          {t.viewAll}
          <ChevronRight size={15} />
        </Link>
      </div>

      <div className="flex items-center gap-2 mb-3 overflow-x-auto scrollbar-hide py-0.5">
        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider text-[#98A2B3] mr-0.5 flex-shrink-0">
          {t.categories}
        </span>
        <button
          onClick={() => setActiveCategory("all")}
          aria-pressed={activeCategory === "all"}
          className={categoryPill(activeCategory === "all")}
        >
          {t.all}
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveCategory(cat.slug)}
            aria-pressed={activeCategory === cat.slug}
            className={categoryPill(activeCategory === cat.slug)}
          >
            {categoryName(cat)}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 mb-3 border-b border-[#E5E7EB] pb-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-0.5">
          <SlidersHorizontal size={13} className="text-[#98A2B3] flex-shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#98A2B3] mr-0.5 flex-shrink-0">
            {t.sortBy}
          </span>
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              aria-pressed={activeTab === tab.value}
              className={sortPill(activeTab === tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {!loading && total > 0 && (
          <span className="hidden sm:inline text-[11px] sm:text-xs font-medium text-[#667085] whitespace-nowrap flex-shrink-0">
            {total > products.length ? `${products.length}/${total}` : total} {t.products}
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5 md:gap-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#E5E7EB] p-2 animate-pulse">
              <div className="bg-[#E5E7EB] rounded-lg aspect-square"></div>
              <div className="h-3 bg-[#E5E7EB] rounded mt-2.5 w-3/4"></div>
              <div className="h-3 bg-[#E5E7EB] rounded mt-1.5 w-1/2"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 text-center">
          <div className="w-14 h-14 rounded-full bg-[#F4F7FB] flex items-center justify-center mb-3">
            <PackageSearch size={24} className="text-[#98A2B3]" />
          </div>
          <p className="text-sm font-semibold text-[#364152]">{t.noProductsFound}</p>
          <p className="text-xs text-[#667085] mt-1">{t.noProductsDesc}</p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setActiveTab("newest");
            }}
            className="mt-4 px-4 py-1.5 rounded-full bg-[#EC008C] text-white text-xs font-semibold hover:bg-[#C40074] transition-colors"
          >
            {t.all}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5 md:gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div ref={sentinelRef} className="flex min-h-[2.5rem] items-center justify-center py-4">
            {loadingMore && (
              <span className="flex items-center gap-2 text-xs font-medium text-[#667085]">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#E5E7EB] border-t-[#EC008C]" />
                {t.loadingMore}
              </span>
            )}
          </div>
          {!hasMore && (
            <p className="pb-2 text-center text-[11px] font-medium text-[#98A2B3]">
              {t.allProductsLoaded}
            </p>
          )}
        </>
      )}
    </section>
  );
}
