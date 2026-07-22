import { gql } from "@apollo/client";

export const RESEND_LOGIN_OTP = gql`
  mutation ResendOTP($email: String!) {
    resendLoginOTP(email: $email) {
      success
      message
    }
  }
`;
