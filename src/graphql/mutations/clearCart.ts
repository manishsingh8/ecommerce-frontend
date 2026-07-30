import { gql } from "@apollo/client";

export const CLEAR_CART = gql`
  mutation ClearCart {
    clearCart {
      id
      items {
        quantity
      }
    }
  }
`;