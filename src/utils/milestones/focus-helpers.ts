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
    checkState: (milestoneId: string, activityId: string) => {
        const data = useMilestoneStore
            .getState()
            .milestones.find((m) => m.id === milestoneId)!
            .dailyGoalData.filter((dg) => dg.activityId === activityId);
        if (!data?.[0]?.startTime) {
            return "Start";
        }
        if (
            data[0].earlyStop &&
            !data[0].projectedEnd // Paused
        ) {
            return "Paused";
        }
        if (data[0].projectedEnd && data[0].projectedEnd <= new Date()) {
            return "Complete";
        }

        return "Ongoing";
    },
    formatSeconds: (num: number) => {
        const minutes = Math.floor(num / 60);
        const seconds = Math.floor(num % 60);

        const formattedMins = String(minutes).padStart(2, "0");
        const formattedSeconds = String(seconds).padStart(2, "0");
        return `${formattedMins}:${formattedSeconds}`;
    },
    create: async (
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
    start: async (milestoneId: string, dataId: string, target: number) => {
        const time = new Date();
        const end = new Date(time.getTime() + target * 60 * 1000);
        await db
            .update(dailyGoalsData)
            .set({
                startTime: time,
                projectedEnd: end,
            })
            .where(eq(dailyGoalsData.id, dataId));
        useMilestoneStore
            .getState()
            .actions.dataSetter(milestoneId, "dailyGoalData", dataId, {
                startTime: time,
                projectedEnd: end,
            });
    },
    pause: async (milestoneId: string, dataId: string) => {
        await db
            .update(dailyGoalsData)
            .set({
                earlyStop: new Date(),
                projectedEnd: null,
            })
            .where(eq(dailyGoalsData.id, dataId));
        useMilestoneStore
            .getState()
            .actions.dataSetter(milestoneId, "dailyGoalData", dataId, {
                earlyStop: new Date(),
                projectedEnd: null,
            });
    },
    resume: async (milestoneId: string, dataId: string) => {
        const data = useMilestoneStore
            .getState()
            .milestones.find((m) => m.id === milestoneId)!
            .dailyGoalData.find((dg) => dg.id === dataId)!;

        const time = new Date();
        const moveForward = time.getTime() - data.earlyStop!.getTime();
        const newStart = new Date(data.startTime!.getTime() + moveForward);

        const elapsedMins = moveForward / 1000 / 60;
        const remaining = data.target - elapsedMins;
        const projectedEnd = new Date(time.getTime() + remaining * 60 * 1000);

        const updated = {
            startTime: newStart,
            earlyStop: null,
            projectedEnd,
        };
        await db
            .update(dailyGoalsData)
            .set(updated)
            .where(eq(dailyGoalsData.id, dataId));
        useMilestoneStore
            .getState()
            .actions.dataSetter(milestoneId, "dailyGoalData", dataId, updated);
    },
};
