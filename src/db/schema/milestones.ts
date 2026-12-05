import * as s from "drizzle-orm/sqlite-core";
import { sqliteTable } from "drizzle-orm/sqlite-core";

export const milestonesTable = sqliteTable("milestones", {
    id: s.text("id").primaryKey(),
    name: s.text("name").notNull(),
    enableCategories: s
        .integer("enable_categories", { mode: "boolean" })
        .notNull()
        .default(false),
    type: s.text("type", { enum: ["nested-counter", "daily-goal"] }).notNull(), // nested-counter, reset-timer, daily goals
    useSingle: s
        .integer("use_single", { mode: "boolean" })
        .notNull()
        .default(false),
    serial: s.integer("serial").notNull().default(0),
});

export const activityCategories = sqliteTable("activity_categories", {
    id: s.text("id").primaryKey(),
    milestoneId: s
        .text("milestone_id")
        .notNull()
        .references(() => milestonesTable.id, { onDelete: "cascade" }),
    name: s.text("name"),
    targetDuration: s.integer("target_duration"), // Seconds: For nested daily goals
});

export const nestedCounterData = sqliteTable("nested_counter_data", {
    id: s.text("id").primaryKey(),
    milestoneId: s
        .text("milestone_id")
        .notNull()
        .references(() => milestonesTable.id, { onDelete: "cascade" }),
    activityId: s
        .text("activity_id")
        .notNull()
        .references(() => activityCategories.id, { onDelete: "cascade" }),
    title: s.text("title"),
    desc: s.text("desc"),
    timestamp: s
        .integer("timestamp", { mode: "timestamp" })
        .notNull()
        .$defaultFn(() => new Date()),
    startTime: s.integer("start_time", { mode: "timestamp" }),
    endTime: s.integer("end_time", { mode: "timestamp" }),
});

export const dailyGoalsData = sqliteTable("daily_goals_data", {
    id: s.text("id").primaryKey(),
    milestoneId: s
        .text("milestone_id")
        .notNull()
        .references(() => milestonesTable.id, { onDelete: "cascade" }),
    activityId: s
        .text("activity_id")
        .notNull()
        .references(() => activityCategories.id, { onDelete: "cascade" }),
    timestamp: s
        .integer("timestamp", { mode: "timestamp" })
        .notNull()
        .$defaultFn(() => new Date()),

    timerState: s
        .text("timer_state", { enum: ["initial", "running", "paused"] })
        .notNull()
        .default("initial"),
    startTime: s.integer("start_time", { mode: "timestamp" }),
    earlyStop: s.integer("early_stop", { mode: "timestamp" }),
    projectedEnd: s.integer("projected_end", { mode: "timestamp" }),
    elapsed: s.integer("elapsed").notNull().default(0),

    target: s.integer("target", { mode: "number" }).notNull().default(0),
    unit: s.text("unit", { enum: ["minutes", "amount"] }).notNull(),

    onCompleteEnd: s
        .integer("on_complete_end", { mode: "boolean" })
        .notNull()
        .default(false),

    completedAmount: s.integer("completed_amount").notNull().default(0),
});

export const subEntriesTemplate = sqliteTable("sub_entries_template", {
    id: s.text("id").primaryKey(),
    activityId: s
        .text("activity_id")
        .notNull()
        .references(() => activityCategories.id, { onDelete: "cascade" }),
    name: s.text("name").notNull(),
});

export const subEntriesData = sqliteTable("sub_entries_data", {
    id: s.text("id").primaryKey(),
    subEntriesTemplateId: s
        .text("sub_entries_template_id")
        .notNull()
        .references(() => subEntriesTemplate.id, { onDelete: "cascade" }),
    nestedCounterDataId: s
        .text("nested_counter_data_id")
        .references(() => nestedCounterData.id, { onDelete: "cascade" }),
    dailyGoalDataId: s
        .text("daily_goals_data_id")
        .references(() => dailyGoalsData.id, { onDelete: "cascade" }),
    timestamp: s
        .integer("timestamp", { mode: "timestamp" })
        .notNull()
        .$defaultFn(() => new Date()),
});

// Fetch data with its correct data type
export const milestonesData = sqliteTable("milestones_data", {
    id: s.text("id").primaryKey(),
    milestoneId: s
        .text("milestone_id")
        .notNull()
        .references(() => milestonesTable.id, { onDelete: "cascade" }),
    createdAt: s
        .integer("created_at", { mode: "timestamp" })
        .notNull()
        .$defaultFn(() => new Date()),
});
