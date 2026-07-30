import { gql } from "@apollo/client";

export const GET_CART = gql`
  query Cart {
    cart {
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