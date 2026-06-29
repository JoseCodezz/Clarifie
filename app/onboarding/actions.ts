"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type OnboardingInput = {
  academicYear: string;
  major: string;
  minor: string;
  expectedGraduation: string;
  gpaRange: string;
  workload: string;
  goals: string[];
};

// Persist the onboarding answers onto the user's profile and flip the
// `onboarded` flag so the auth gate stops sending them back here. Then route
// into the dashboard. Everything is optional — blanks are stored as null.
export async function completeOnboarding(input: OnboardingInput) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({
      academic_year: input.academicYear || null,
      major: input.major.trim() || null,
      minor: input.minor.trim() || null,
      expected_graduation: input.expectedGraduation || null,
      gpa_range: input.gpaRange || null,
      workload: input.workload || null,
      goals: input.goals,
      onboarded: true,
    })
    .eq("id", user.id);

  if (error) {
    // Surface to the caller so onboarding can show an error instead of a
    // silent no-op. (Caller catches and displays.)
    throw new Error(error.message);
  }

  redirect("/dashboard");
}
