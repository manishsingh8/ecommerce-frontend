import { useMutation } from "@apollo/client/react";
import { REMOVE_FROM_CART } from "@/graphql/mutations/removeFromCart";
import { GET_CART } from "@/graphql/queries/cart";

export const useRemoveFromCart = () => {
  return useMutation(REMOVE_FROM_CART, {
    refetchQueries: [{ query: GET_CART }],
  });
};