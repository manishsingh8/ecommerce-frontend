import { useMutation } from "@apollo/client/react";
import { UPDATE_CART_QUANTITY } from "@/graphql/mutations/updateCartQuantity";
import { GET_CART } from "@/graphql/queries/cart";

export const useUpdateCartQuantity = () => {
  return useMutation(UPDATE_CART_QUANTITY, {
    refetchQueries: [{ query: GET_CART }],
  });
};