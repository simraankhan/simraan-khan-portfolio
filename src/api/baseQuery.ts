import { BaseQueryFn, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseQuery: BaseQueryFn = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
});
