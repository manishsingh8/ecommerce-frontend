import { gql } from "@apollo/client";

export const GET_ME = gql`
  query Me {
    me {
      id
      name
      email
      phone
      avatar
      role
      addresses {
        id
        fullName
        phone
        addressLine1
        addressLine2
        city
        state
        country
        pincode
        isDefault
      }
    }
  }
`;