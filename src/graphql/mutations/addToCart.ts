import { gql } from "@apollo/client";

export const ADD_TO_CART = gql`
  mutation AddToCart(
    $productId: ID!
    $quantity: Int!
  ) {
    addToCart(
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