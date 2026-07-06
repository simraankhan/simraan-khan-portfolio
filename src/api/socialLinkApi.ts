import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseQuery";

export const socialLinkApi = createApi({
  reducerPath: "socialLinkApi",
  baseQuery,
  endpoints: (build) => ({
    getSocialLinks: build.query<ResponseList<SocialLink>, void>({
      query: () => "/social-link",
    }),
  }),
});

export const { useGetSocialLinksQuery } = socialLinkApi;
