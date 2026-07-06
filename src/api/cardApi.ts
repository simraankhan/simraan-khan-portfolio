import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseQuery";

export const cardApis = createApi({
  reducerPath: "cardApi",
  baseQuery,
  endpoints: (builder) => ({
    getCardsBySlug: builder.query<ResponseList<Card>, string>({
      query: (slug: string) => `/card/${slug}`,
    }),
  }),
});

export const { useGetCardsBySlugQuery } = cardApis;
