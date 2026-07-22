import { gql } from "@apollo/client";

export const VERIFY_OTP_MUTATION = gql`
  mutation VerifyLoginOTP($email: String!, $otp: String!) {
    verifyLoginOTP(email: $email, otp: $otp) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;
