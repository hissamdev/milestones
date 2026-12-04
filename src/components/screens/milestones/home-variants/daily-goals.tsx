import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { MilestoneActivity } from "@/types/milestone-types";
import { focusHelper } from "@/utils/milestones/focus-helpers";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useShallow } from "zustand/react/shallow";

export default function DailyGoalsHome({ id }: { id: string }) {
    const { milestone } = useMilestoneStore(
        useShallow((state) => ({
            milestone: state.milestones.find((m) => m.id === id)!,
        })),
    );
    const router = useRouter();

    const handleDailyGoalFocus = async (activity: MilestoneActivity) => {
        const state = focusHelper.checkState(milestone.id, activity.id);
        if (state === "Start") {
            // Call start
            const dataId = await focusHelper.create(
                milestone.id,
                activity,
                activity.targetDuration!,
            );
            router.replace({
                pathname: "/milestone-screens/daily-goal-focus-screen",
                params: {
                    milestoneId: milestone.id,
                    activityId: activity.id,
                    dataId,
                },
            });
        } else if (state === "Running" || state === "Paused") {
            router.replace({
                pathname: "/milestone-screens/daily-goal-focus-screen",
                params: {
                    milestoneId: milestone.id,
                    activityId: activity.id,
                    dataId: milestone.dailyGoalData[0].id,
                },
            });
        }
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
                                            focusHelper.checkState(
                                                milestone.id,
                                                c.id!,
                                            ) === "Complete"
                                        )
                                    }
                                    onPress={() => handleDailyGoalFocus(c)}
                                >
                                    <Text>
                                        {focusHelper.checkState(
                                            milestone.id,
                                            c.id,
                                        )}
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
