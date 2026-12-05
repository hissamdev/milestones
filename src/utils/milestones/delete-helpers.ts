import { db } from "@/db/client";
import {
    activityCategories,
    milestonesTable,
    subEntriesData,
    subEntriesTemplate,
} from "@/db/schema/milestones";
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

export async function deleteSubEntryTemplate(
    milestoneId: string,
    activityId: string,
    subEntryTemplateId: string,
    key: MilestoneDataKeys,
) {
    try {
        await db
            .delete(subEntriesTemplate)
            .where(eq(subEntriesTemplate.id, subEntryTemplateId));

        useMilestoneStore.setState((prev) => ({
            ...prev,
            milestones: prev.milestones.map((m) =>
                m.id === milestoneId
                    ? {
                          ...m,
                          categories: m.categories.map((a) =>
                              a.id === activityId
                                  ? {
                                        ...a,
                                        templates: a.templates.filter(
                                            (t) => t.id !== subEntryTemplateId,
                                        ),
                                    }
                                  : { ...a },
                          ),
                          [key]: m[key].map((d) => ({
                              ...d,
                              subEntriesData: d.subEntriesData.filter(
                                  (se) => se.template.id !== subEntryTemplateId,
                              ),
                          })),
                      }
                    : { ...m },
            ),
        }));
    } catch (err) {
        console.error(err);
    }
}

export async function deleteOneSubEntry(
    milestoneId: string,
    dataId: string,
    subEntryId: string,
    key: MilestoneDataKeys,
) {
    try {
        await db
            .delete(subEntriesData)
            .where(eq(subEntriesData.id, subEntryId));

        useMilestoneStore.setState((prev) => ({
            ...prev,
            milestones: prev.milestones.map((m) =>
                m.id === milestoneId
                    ? {
                          ...m,
                          [key]: m[key].map((d) =>
                              d.id === dataId
                                  ? {
                                        ...d,
                                        subEntriesData: d.subEntriesData.filter(
                                            (sd) => sd.id !== subEntryId,
                                        ),
                                    }
                                  : { ...d },
                          ),
                      }
                    : { ...m },
            ),
        }));
    } catch (err) {
        console.error(err);
    }
}
