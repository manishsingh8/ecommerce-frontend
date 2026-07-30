import { gql } from "@apollo/client";

export const REMOVE_FROM_CART = gql`
  mutation RemoveFromCart(
    $productId: ID!
  ) {
    removeFromCart(
      productId: $productId
    ) {
      id
      items {
        quantity
        selected
        product {
          id
        }
      }
    }
  }
`;