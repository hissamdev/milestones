import { db } from "@/db/client";
import { dailyGoalsData, nestedCounterData } from "@/db/schema/milestones";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { MilestoneActivity } from "@/types/milestone-types";
import { eq } from "drizzle-orm";
import { randomUUID } from "expo-crypto";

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

export const focusHelper = {
    start: async (
        milestoneId: string,
        activity: MilestoneActivity,
        target: number,
    ) => {
        const [dailyGoal] = await db
            .insert(dailyGoalsData)
            .values({
                id: randomUUID(),
                milestoneId,
                activityId: activity.id,
                unit: "minutes",
                target,
            })
            .returning();

        useMilestoneStore
            .getState()
            .actions.insertData(
                milestoneId,
                activity,
                dailyGoal,
                "dailyGoalData",
            );
        return dailyGoal.id;
    },
};
