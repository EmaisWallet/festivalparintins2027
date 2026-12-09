import { redirect } from "next/navigation";
import { listWorkspaces } from "@/lib/store";

export default async function Home() {
  const [primeiro] = await listWorkspaces();
  redirect(`/w/${primeiro.slug}`);
}
