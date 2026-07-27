import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query Products($page: Int!, $limit: Int!) {
    products(page: $page, limit: $limit) {
      products {
        id
        title
        description
        image
        price
        category
        stock
        rating
      }
      totalProducts
      totalPages
      currentPage
    }
  }
`;