import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShallow } from "zustand/react/shallow";

export default function DailyGoalFocusScreen() {
    const {
        milestoneId,
        activityId,
        dataId,
    }: { milestoneId: string; activityId: string; dataId: string } =
        useLocalSearchParams();
    const { milestone, activity } = useMilestoneStore(
        useShallow((state) => ({
            milestone: state.milestones.find((m) => m.id === milestoneId)!,
            activity: state.milestones
                .find((m) => m.id === milestoneId)!
                .categories.find((a) => a.id === activityId)!,
        })),
    );

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View
                style={{
                    padding: 20,
                    flex: 1,
                }}
            >
                <Text
                    style={{
                        textAlign: "center",
                        fontSize: 25,
                        fontWeight: 500,
                    }}
                >
                    {milestone.dailyGoalData[0].activity?.name}
                </Text>
                <Text
                    style={{
                        textAlign: "center",
                        fontSize: 20,
                    }}
                >
                    {milestone.dailyGoalData[0].target} mins
                </Text>
                <View style={{ marginHorizontal: "auto", marginTop: 200 }}>
                    <Text>Elapsed</Text>
                </View>
                <TouchableOpacity
                    style={{
                        marginHorizontal: "auto",
                        marginTop: "auto",
                        marginBottom: 100,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "50%",
                        aspectRatio: 1 / 1,
                        borderWidth: 4,
                        borderRadius: 500,
                        borderColor: "gray",
                    }}
                >
                    <Text style={{ fontSize: 20 }}>Start</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
