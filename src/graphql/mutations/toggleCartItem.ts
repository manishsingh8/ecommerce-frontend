import { gql } from "@apollo/client";

export const TOGGLE_CART_ITEM = gql`
  mutation ToggleCartItem(
    $productId: ID!
    $selected: Boolean!
  ) {
    toggleCartItem(
      productId: $productId
      selected: $selected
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