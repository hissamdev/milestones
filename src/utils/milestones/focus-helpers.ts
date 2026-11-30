import { db } from "@/db/client";
import { nestedCounterData } from "@/db/schema/milestones";
import { eq } from "drizzle-orm";

export async function focusEndTime(milestoneId: string, dataId: string) {
    try {
        await db
            .update(nestedCounterData)
            .set({
                endTime: new Date(),
            })
            .where(eq(nestedCounterData.milestoneId, milestoneId));
    } catch (err) {
        console.error(err);
    }
}
