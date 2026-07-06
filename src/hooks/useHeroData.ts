import { useGetProfileQuery } from "../api/profileApi";
import { useGetSocialLinksQuery } from "../api/socialLinkApi";

export const useGetHeroData = () => {
  const { data: profileData, isFetching: profileIsFetching } =
    useGetProfileQuery();
  const { data: socialLinksData, isFetching: socialLinksIsFetching } =
    useGetSocialLinksQuery();

  const socialLinks = socialLinksData?.response?.data?.reduce((acc, curr) => {
    acc[curr.platform] = curr.url;
    return acc;
  }, {} as any);

  const personalInfo = {
    name: profileData?.response?.name,
    about: profileData?.response?.aboutProfile,
    socialLinks,
    experience: profileData?.response?.experience,
    location: profileData?.response?.location,
    education: profileData?.response?.education,
    topSkills: profileData?.response?.topSkills,
    email: profileData?.response?.email,
    roles: profileData?.response?.roles,
    visaStatus: profileData?.response?.visaStatus || "Employment Visa",
  };

  return {
    loading: profileIsFetching || socialLinksIsFetching,
    personalInfo,
  };
};
