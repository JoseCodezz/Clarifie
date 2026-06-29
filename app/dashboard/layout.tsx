import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/dashboard/sidebar";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard — Clarifie",
};

// Shell for the authenticated app. Lives outside the (auth) group and the
// landing layout so the Navbar/Footer never render here — just the sidebar +
// page content.
//
// Two guards run here (the proxy already verified a session exists):
//   1. Belt-and-suspenders auth check via getUser().
//   2. Onboarding gate — a signed-in but un-onboarded user is sent to finish.
export default async function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, onboarded")
    .eq("id", user.id)
    .single();

  if (!profile?.onboarded) redirect("/onboarding");

  const name = profile.full_name?.trim() || "Your account";

  return (
    <div className="flex min-h-dvh flex-1 bg-cream">
      <Sidebar name={name} email={user.email ?? ""} />
      <div className="flex flex-1 flex-col overflow-hidden">{children}</div>
    </div>
  );
}
