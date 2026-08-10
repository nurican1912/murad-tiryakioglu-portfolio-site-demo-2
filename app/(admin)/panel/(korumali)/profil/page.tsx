import { ProfileEditor } from "@/components/panel/profile-editor";
import { getContent } from "@/lib/content";

export default async function ProfilePage() {
  const content = await getContent();
  return <ProfileEditor profile={content.profile} />;
}
