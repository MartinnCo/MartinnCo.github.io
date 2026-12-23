import { getEntry } from "astro:content";

export type Profile = Awaited<ReturnType<typeof getProfile>>;

export async function getProfile() {
  const profile = await getEntry("site", "profile");
  if (!profile)
    throw new Error("src/content/site/profile.yaml has no 'profile' entry");
  return profile.data;
}
