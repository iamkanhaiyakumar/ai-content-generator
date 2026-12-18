import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import moment from "moment";
import { db } from "@/utils/db";
import { AIOutput } from "@/utils/schema";

/**
 * Server-only data helpers. These are plain functions, not server actions,
 * so the browser cannot call them directly with an arbitrary email.
 */

/** Email of the signed-in Clerk user, or null when signed out. */
export async function getCurrentUserEmail(): Promise<string | null> {
  const user = await currentUser();
  return user?.primaryEmailAddress?.emailAddress ?? null;
}

/** Credits used = total characters of all generated output for this user. */
export async function getUsageForEmail(email: string): Promise<number> {
  const rows = await db
    .select({ aiResponse: AIOutput.aiResponse })
    .from(AIOutput)
    .where(eq(AIOutput.createdBy, email));

  return rows.reduce((total, row) => total + (row.aiResponse?.length ?? 0), 0);
}

export async function saveOutput(params: {
  email: string;
  templateSlug: string;
  formData: Record<string, string>;
  aiResponse: string;
}): Promise<void> {
  await db.insert(AIOutput).values({
    formData: JSON.stringify(params.formData),
    templateSlug: params.templateSlug,
    aiResponse: params.aiResponse,
    createdBy: params.email,
    createdAt: moment().format("DD/MM/YYYY"),
  });
}
