import { db } from "@/db/client";
import { activityCategories, milestonesTable } from "@/db/schema/milestones";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { eq } from "drizzle-orm";
import { MilestoneDataKeys } from "./milestone-helpers";

// Delete milestone
export async function deleteMilestone(milestoneId: string) {
    try {
        console.log("Deleting");
        await db
            .delete(milestonesTable)
            .where(eq(milestonesTable.id, milestoneId));

        useMilestoneStore.setState((prev) => ({
            ...prev,
            milestones: prev.milestones.filter((m) => m.id !== milestoneId),
        }));
    } catch (err) {
        console.error(err);
    }
}

export async function deleteActivity(
    milestoneId: string,
    activityId: string,
    key: MilestoneDataKeys,
) {
    try {
        await db
            .delete(activityCategories)
            .where(eq(activityCategories.id, activityId));

        useMilestoneStore.setState((prev) => ({
            milestones: prev.milestones.map((m) =>
                m.id === milestoneId
                    ? {
                          ...m,
                          categories: m.categories.filter(
                              (a) => a.id !== activityId,
                          ),
                          [key]: m[key].filter(
                              (k) => k.activityId !== activityId,
                          ),
                      }
                    : {
                          ...m,
                      },
            ),
        }));
    } catch (err) {
        console.error(err);
    }
}
