import { getUser } from "@/lib/supabase/server";

// Researcher admin allowlist: comma-separated emails in the RESEARCHER_EMAILS
// environment variable. No default: when it is unset, nobody is a researcher.
function authorizedEmails() {
  return new Set((process.env.RESEARCHER_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean));
}

export async function requireResearcher() {
  const user = await getUser();
  const email = user?.email?.toLowerCase();
  if (!user || !email || !authorizedEmails().has(email)) return null;
  return { id: user.id, email };
}
