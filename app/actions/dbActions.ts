"use server";

import { getCurrentUserEmail, getUsageForEmail } from "@/lib/usage";

/**
 * Returns the signed-in user's credit usage. The user is identified on the
 * server from the Clerk session, never from a value sent by the browser.
 */
export async function getUserTotalUsage(): Promise<number> {
  const email = await getCurrentUserEmail();
  if (!email) return 0;

  try {
    return await getUsageForEmail(email);
  } catch (error) {
    console.error("Error fetching usage:", error);
    return 0;
  }
}
