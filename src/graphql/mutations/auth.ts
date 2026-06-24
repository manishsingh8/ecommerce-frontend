import { gql } from "@apollo/client";

export const SIGNUP_MUTATION = gql`
  mutation Signup(
    $name: String!
    $email: String!
    $password: String!
  ) {
    signup(
      name: $name
      email: $email
      password: $password
    ) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

export const SIGNIN_MUTATION = gql`
  mutation Signin(
    $email: String!
    $password: String!
  ) {
    signin(
      email: $email
      password: $password
    ) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;