import { db } from "@/db/client";
import { dailyGoalsData, nestedCounterData } from "@/db/schema/milestones";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { DailyGoalsData, MilestoneActivity } from "@/types/milestone-types";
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
        if (!data?.[0] || data[0].timerState === "initial") {
            return "Start";
        }
        if (data[0].timerState === "running") {
            return "Running";
        }
        if (data[0].timerState === "paused") {
            return "Paused";
        }
        if (data[0].projectedEnd && data[0].projectedEnd <= new Date()) {
            return "Complete";
        }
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
        const end = new Date(time.getTime() + target * 1000);

        const updated: Partial<DailyGoalsData> = {
            startTime: time,
            projectedEnd: end,
            timerState: "running",
        };

        await db
            .update(dailyGoalsData)
            .set(updated)
            .where(eq(dailyGoalsData.id, dataId));
        useMilestoneStore
            .getState()
            .actions.dataSetter(milestoneId, "dailyGoalData", dataId, updated);
    },
    pause: async (milestoneId: string, dataId: string) => {
        const data = useMilestoneStore
            .getState()
            .milestones.find((m) => m.id === milestoneId)!
            .dailyGoalData.find((dg) => dg.id === dataId)!;
        const elapsed = Math.round(
            (new Date().getTime() - data.startTime!.getTime()) / 1000,
        );
        const updated: Partial<DailyGoalsData> = {
            elapsed,
            timerState: "paused",
        };

        await db
            .update(dailyGoalsData)
            .set(updated)
            .where(eq(dailyGoalsData.id, dataId));
        useMilestoneStore
            .getState()
            .actions.dataSetter(milestoneId, "dailyGoalData", dataId, updated);
    },
    resume: async (milestoneId: string, dataId: string) => {
        const data = useMilestoneStore
            .getState()
            .milestones.find((m) => m.id === milestoneId)!
            .dailyGoalData.find((dg) => dg.id === dataId)!;

        // Current time - Paused time
        const pauseDuration =
            new Date().getTime() -
            new Date(data.startTime!.getTime() + data.elapsed * 1000).getTime();
        const newStart = new Date(data.startTime!.getTime() + pauseDuration);
        const remainingGoal = data.target - data.elapsed;
        const projectedEnd = !remainingGoal
            ? null
            : new Date(newStart.getTime() + remainingGoal * 1000);

        const updated: Partial<DailyGoalsData> = {
            startTime: newStart,
            projectedEnd,
            timerState: "running",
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
