import { gql } from "@apollo/client";

export const UPDATE_CART_QUANTITY = gql`
  mutation UpdateCartQuantity(
    $productId: ID!
    $quantity: Int!
  ) {
    updateCartQuantity(
      productId: $productId
      quantity: $quantity
    ) {
      id
      items {
        quantity
        selected
        product {
          id
          title
          image
          price
          stock
        }
      }
    }
  }
`;