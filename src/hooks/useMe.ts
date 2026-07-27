"use client";

import { useQuery } from "@apollo/client/react";
import { GET_ME } from "@/graphql/queries/getMe";

export const useMe = () => {
  return useQuery(GET_ME);
};