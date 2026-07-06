import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseQuery";

export const experienceApi = createApi({
  reducerPath: "experienceApi",
  baseQuery,
  endpoints: (builder) => ({
    getExperiences: builder.query<ResponseList<Experience>, void>({
      query: () => "/experience",
    }),
  }),
});

export const { useGetExperiencesQuery } = experienceApi;
