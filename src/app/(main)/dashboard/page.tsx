"use client";
import { useEffect, useMemo, useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { Spinner } from "@/components/ui/spinner";
import  ProductGrid  from "@/components/ProductGrid";
import Pagination from "@/components/Pagination";
import { useSearchParams } from "next/navigation";

const page = () => {
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);
  const limit = 20;
  const { data, loading, error } = useProducts(page, limit);
  const products = data?.products?.products ?? [];

  const search = (searchParams.get("search") ?? "").trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    if (!search) return products;

    return products.filter((p) => {
      const title = p.title?.toLowerCase() ?? "";
      const category = p.category?.toLowerCase() ?? "";

      return title.includes(search) || category.includes(search);
    });
  }, [products, search]);

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [page]);

if (loading) return <Spinner />;
if (error) return <p>{error.message}</p>;
return (
 <div className="container mx-auto py-10">
      <ProductGrid products={filteredProducts} />
      {!search && (
        <Pagination
          currentPage={data?.products?.currentPage ?? 1}
          totalPages={data?.products?.totalPages ?? 1}
          onPageChange={setPage}
        />
      )}
    </div>
);
};



export default page;
