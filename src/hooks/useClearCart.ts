import { useMutation } from "@apollo/client/react";
import { CLEAR_CART } from "@/graphql/mutations/clearCart";
import { GET_CART } from "@/graphql/queries/cart";

export const useClearCart = () => {
  return useMutation(CLEAR_CART, {
    refetchQueries: [{ query: GET_CART }],
  });
};