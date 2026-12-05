import { db } from "@/db/client";
import {
    activityCategories,
    milestonesTable,
    nestedCounterData,
    subEntriesData,
    subEntriesTemplate,
} from "@/db/schema/milestones";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import {
    CreateNCForm,
    MilestoneActivity,
    NestedMilestone,
    SubEntryTemplate,
} from "@/types/milestone-types";
import { randomUUID } from "expo-crypto";

export async function createDGMilestone(m: CreateNCForm) {
    try {
        db.transaction((tx) => {
            if (m.type === "") {
                return {
                    success: false,
                    message: "Type empty",
                };
            }
            const milestone = tx
                .insert(milestonesTable)
                .values({
                    id: m.id,
                    name: m.name,
                    type: m.type,
                })
                .returning()
                .get();
            console.log("M categories", typeof m.categories);
            const categories = tx
                .insert(activityCategories)
                .values(m.categories)
                .returning()
                .all();
            const preparedSubEntries = m.categories.flatMap((c) =>
                c.templates?.map((t) => t),
            );

            let subEntries: SubEntryTemplate[];
            if (preparedSubEntries.length) {
                subEntries = tx
                    .insert(subEntriesTemplate)
                    .values(preparedSubEntries)
                    .returning()
                    .all();
            }

            const constructNestedMilestone: NestedMilestone = {
                ...milestone,
                categories: categories.map((c) => ({
                    ...c,
                    templates: subEntries.length
                        ? subEntries.filter((se) => se.activityId === c.id)
                        : [],
                })),
                dailyGoalData: [],
                nestedCounterData: [],
            };
            useMilestoneStore
                .getState()
                .actions.insertMilestone(constructNestedMilestone);
        });
    } catch (err) {
        console.log(err);
    }
}

export async function createNCMilestone(m: CreateNCForm) {
    try {
        db.transaction((tx) => {
            if (m.type === "") {
                return {
                    success: false,
                    message: "Type empty",
                };
            }
            const milestone = tx
                .insert(milestonesTable)
                .values({
                    id: m.id,
                    name: m.name,
                    type: m.type,
                })
                .returning()
                .get();
            const categories = tx
                .insert(activityCategories)
                .values(m.categories)
                .returning()
                .all();
            const preparedSubEntries = m.categories.flatMap((c) =>
                c.templates.map((t) => t),
            );
            let subEntries: SubEntryTemplate[] = [];
            if (preparedSubEntries.length) {
                subEntries = tx
                    .insert(subEntriesTemplate)
                    .values(preparedSubEntries)
                    .returning()
                    .all();
            }

            const constructNestedMilestone: NestedMilestone = {
                ...milestone,
                categories: categories.map((c) => ({
                    ...c,
                    templates: subEntries.length
                        ? subEntries.filter((se) => se.activityId === c.id)
                        : [],
                })),
                dailyGoalData: [],
                nestedCounterData: [],
            };
            useMilestoneStore
                .getState()
                .actions.insertMilestone(constructNestedMilestone);
        });
    } catch (err) {
        console.log(err);
    }
}

export async function createActivityHelper(milestoneId: string, name: string) {
    try {
        const [activity] = await db
            .insert(activityCategories)
            .values({
                id: randomUUID(),
                milestoneId,
                name,
            })
            .returning();

        useMilestoneStore
            .getState()
            .actions.insertCategory(milestoneId, activity);
    } catch (err) {
        console.error(err);
    }
}

export async function createSubEntryTemplate(
    milestoneId: string,
    activityId: string,
    name: string,
) {
    try {
        const [subEntry] = await db
            .insert(subEntriesTemplate)
            .values({
                id: randomUUID(),
                activityId,
                name,
            })
            .returning();

        useMilestoneStore
            .getState()
            .actions.insertTemplate(milestoneId, activityId, subEntry);
    } catch (err) {
        console.error(err);
    }
}

export async function insertNCData(
    milestoneId: string,
    activity: MilestoneActivity,
) {
    const [res] = await db
        .insert(nestedCounterData)
        .values({
            id: randomUUID(),
            milestoneId,
            activityId: activity.id,
        })
        .returning();
    useMilestoneStore
        .getState()
        .actions.insertData(milestoneId, activity, res, "nestedCounterData");
}

export type MilestoneDataKeys = "nestedCounterData" | "dailyGoalData";
export async function insertSubEntryData(
    milestoneId: string,
    dataId: string,
    template: SubEntryTemplate,
    property: MilestoneDataKeys,
) {
    const [subEntry] = await db
        .insert(subEntriesData)
        .values({
            id: randomUUID(),
            [property + "Id"]: dataId,
            subEntriesTemplateId: template.id,
        })
        .returning();

    useMilestoneStore
        .getState()
        .actions.insertSubEntry(
            milestoneId,
            template,
            dataId,
            subEntry,
            property,
        );
}
