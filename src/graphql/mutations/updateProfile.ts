import { gql } from "@apollo/client";

export const UPDATE_PROFILE_MUTATION = gql`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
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