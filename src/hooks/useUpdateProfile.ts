"use client";

import { useMutation } from "@apollo/client/react";
import { UPDATE_PROFILE_MUTATION } from "@/graphql/mutations/updateProfile";
import { GET_ME } from "@/graphql/queries/getMe";

export const useUpdateProfile = () => {
  return useMutation(UPDATE_PROFILE_MUTATION, {
    refetchQueries: [{ query: GET_ME }],
    awaitRefetchQueries: true,
  });
};