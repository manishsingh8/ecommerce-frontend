"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import UserDrawer from "./UserDrawer";
import Link from "next/link";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") ?? "";

  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/dashboard") {
      setSearch(urlSearch);
    }
  }, [pathname, urlSearch, searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = search.trim();
      const nextUrl = trimmed
        ? `/dashboard?search=${encodeURIComponent(trimmed)}`
        : "/dashboard";

      if (pathname !== "/dashboard" || trimmed !== urlSearch) {
        router.replace(nextUrl);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, router, pathname, urlSearch]);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-white px-6">
       
         <Link href="/dashboard" className="text-xl font-bold cursor-pointer">
          Ecommerce
        </Link>

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <UserMenu
          onClick={() => setDrawerOpen(true)}
        />

      </header>

      <UserDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  );
}