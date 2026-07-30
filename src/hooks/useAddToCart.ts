import { useMutation } from "@apollo/client/react";
import { ADD_TO_CART } from "@/graphql/mutations/addToCart";
import { GET_CART } from "@/graphql/queries/cart";

export const useAddToCart = () => {
  return useMutation(ADD_TO_CART, {
    refetchQueries: [{ query: GET_CART }],
  });
};