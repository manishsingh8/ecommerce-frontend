"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import UserDrawer from "./UserDrawer";
import Link from "next/link";

export default function Header() {
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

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