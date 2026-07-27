"use client";

import { useQuery } from "@apollo/client/react";
import { GET_ME } from "@/graphql/queries/getMe";
import { MeResponse } from "@/types/user.type";

export const useMe = () => {
  return useQuery<MeResponse>(GET_ME);
};