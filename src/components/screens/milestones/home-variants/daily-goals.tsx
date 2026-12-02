import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { MilestoneActivity } from "@/types/milestone-types";
import { focusHelper } from "@/utils/milestones/focus-helpers";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useShallow } from "zustand/react/shallow";

export default function DailyGoalsHome({ id }: { id: string }) {
    const { milestone, actions } = useMilestoneStore(
        useShallow((state) => ({
            milestone: state.milestones.find((m) => m.id === id)!,
            actions: state.actions,
        })),
    );
    const router = useRouter();

    const handleDailyGoalFocus = async (activity: MilestoneActivity) => {
        const state = checkState(activity.id, activity.targetDuration!);
        if (state === "Start") {
            // Call start
            const dataId = await focusHelper.start(
                milestone.id,
                activity,
                activity.targetDuration!,
            );
            router.push({
                pathname: "/milestone-screens/daily-goal-focus-screen",
                params: {
                    milestoneId: milestone.id,
                    activityId: activity.id,
                    dataId,
                },
            });
        } else if (state === "Continue") {
            router.push({
                pathname: "/milestone-screens/daily-goal-focus-screen",
                params: {
                    milestoneId: milestone.id,
                    activityId: activity.id,
                    dataId: milestone.dailyGoalData[0].id,
                },
            });
        }
    };

    const checkState = (activityId: string, activityTarget: number) => {
        const activityGoalData = milestone.dailyGoalData.filter(
            (dg) => dg.activityId === activityId,
        );
        const isInitial = !activityGoalData.length;
        if (isInitial) return "Start";
        const isComplete =
            activityGoalData[0].completedAmount === activityTarget;
        if (isComplete) return "Complete";
        const isOngoing =
            (!!activityGoalData[0].startTime &&
                !!activityGoalData[0].earlyStop &&
                !activityGoalData[0].projectedEnd) ||
            (!activityGoalData[0].earlyStop &&
                !activityGoalData[0].projectedEnd);
        if (isOngoing) return "Continue";
    };

    return (
        <View style={{ padding: 10, backgroundColor: "white" }}>
            <Text style={{ fontSize: 18 }}>{milestone.name}</Text>

            <View style={{ marginTop: 10 }}>
                {milestone.categories.map((c) => {
                    return (
                        <View
                            key={c.id}
                            style={{
                                padding: 10,
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                borderWidth: 1,
                                borderRadius: 5,
                            }}
                        >
                            <View>
                                <Text style={{ fontSize: 16 }}>{c.name}</Text>
                                <Text>Milestone description</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "right" }}>
                                    {
                                        milestone.dailyGoalData?.[0]
                                            ?.completedAmount
                                    }
                                    /{c.targetDuration}
                                </Text>
                                <TouchableOpacity
                                    disabled={
                                        !!(
                                            checkState(
                                                c.id,
                                                c.targetDuration!,
                                            ) === "Complete"
                                        )
                                    }
                                    onPress={() => handleDailyGoalFocus(c)}
                                >
                                    <Text>
                                        {checkState(c.id, c.targetDuration!)}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}
