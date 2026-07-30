import { useQuery } from "@apollo/client/react";
import { GET_CART } from "@/graphql/queries/cart";
import { CartResponse } from "@/types/cart";

export const useCart = () => {
  return useQuery<CartResponse>(GET_CART, {
    fetchPolicy: "cache-and-network",
  });
};