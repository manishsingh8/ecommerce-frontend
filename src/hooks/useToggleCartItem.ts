import { useMutation } from "@apollo/client/react";
import { TOGGLE_CART_ITEM } from "@/graphql/mutations/toggleCartItem";
import { GET_CART } from "@/graphql/queries/cart";

export const useToggleCartItem = () => {
  return useMutation(TOGGLE_CART_ITEM, {
    refetchQueries: [{ query: GET_CART }],
  });
};