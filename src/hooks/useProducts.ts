import { useQuery } from "@apollo/client/react";
import { GET_PRODUCTS } from "@/graphql/queries/products";

export const useProducts = (page: number, limit: number) => {
  return useQuery(GET_PRODUCTS, {
    variables: {
      page,
      limit,
    },
    fetchPolicy: "cache-and-network",
  });
};