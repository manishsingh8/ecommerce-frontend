"use client";
import { useState,useEffect } from "react";
import { useProducts } from "@/hooks/useProducts";
import { Spinner } from "@/components/ui/spinner";
import  ProductGrid  from "@/components/ProductGrid";
import Pagination from "@/components/Pagination";

const page = () => {
  const [page, setPage] = useState(1);
  const limit = 20;
  const { data, loading, error } = useProducts(page, limit);
  const products = data?.products?.products ?? [];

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
      <ProductGrid products={products} />
      <Pagination
        currentPage={data?.products?.currentPage ?? 1}
        totalPages={data?.products?.totalPages ?? 1}
        onPageChange={setPage}
      />
    </div>
);
};



export default page;
