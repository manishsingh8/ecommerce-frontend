import { useQuery } from "@apollo/client/react";
import { GET_PRODUCTS } from "@/graphql/queries/products";
import { ProductsResponse } from "@/types/product";

export const useProducts = (page: number, limit: number) => {
  return useQuery<ProductsResponse>(GET_PRODUCTS, {
    variables: {
      page,
      limit,
    },
    fetchPolicy: "cache-and-network",
  });
};