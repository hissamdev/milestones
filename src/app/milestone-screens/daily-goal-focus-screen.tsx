import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { focusHelper } from "@/utils/milestones/focus-helpers";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DailyGoalFocusScreen() {
    const {
        milestoneId,
        activityId,
        dataId,
    }: { milestoneId: string; activityId: string; dataId: string } =
        useLocalSearchParams();
    // const { milestone, data } = useMilestoneStore(
    //     useShallow((state) => ({
    //         milestone: state.milestones.find((m) => m.id === milestoneId)!,
    //         data: state.milestones
    //             .find((m) => m.id === milestoneId)!
    //             .dailyGoalData.find((dg) => dg.id === dataId)!, // Using a filter was causing inf loops
    //     })),
    // );
    const milestone = useMilestoneStore(
        (state) => state.milestones.find((m) => m.id === milestoneId)!,
    );
    const data = useMilestoneStore(
        (state) =>
            state.milestones
                .find((m) => m.id === milestoneId)!
                .dailyGoalData.find((dg) => dg.id === dataId)!,
    );
    const [activate, setActivate] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [isGoalReached, setIsGoalReached] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (!activate) return;
        const run = async () => {
            timerRef.current = setInterval(repeat, 100);
        };

        run();

        return () => clearInterval(timerRef.current);
    }, [activate]);

    const handleControls = async () => {
        const state = focusHelper.checkState(milestone.id, activityId); // Check state when multiple controls are handled by the same button
        if (data.timerState === "initial") {
            console.log("Starting");
            focusHelper.start(milestone.id, dataId, data.target);
            setActivate(true);
            return;
        }
        if (data.timerState === "running") {
            console.log("Pausing");
            setActivate(false);
            await focusHelper.pause(milestone.id, data.id);
            clearInterval(timerRef.current);

            return;
        }
        if (data.timerState === "paused") {
            await focusHelper.resume(milestone.id, data.id);
            setActivate(true);
            return;
        }
    };

    const repeat = () => {
        const handlerData = useMilestoneStore
            .getState()
            .milestones.find((m) => m.id === milestoneId)!
            .dailyGoalData.find((dg) => dg.id === dataId)!;
        const remainingTarget =
            (new Date().getTime() - handlerData.startTime!.getTime()) /
            1000 /
            60;
        const goalReached =
            !remainingTarget || remainingTarget >= handlerData.target;

        if (
            // Goal reached, end on complete enabled, state is false
            goalReached &&
            handlerData.onCompleteEnd &&
            !isGoalReached
        ) {
            clearInterval(timerRef.current);
            setActivate(false);
            setIsGoalReached(true);
            focusHelper.pause(milestone.id, dataId);
            return;
        }
        if (goalReached && !isGoalReached) {
            setIsGoalReached((prev) => prev || true);
        }
        const calculatedSeconds =
            Math.round(
                new Date().getTime() - handlerData.startTime!.getTime(),
            ) / 1000;
        setSeconds(calculatedSeconds);
    };

    // const handleButtonState = (
    //     state: ReturnType<typeof focusHelper.checkState>,
    // ) => {
    //     return state === "Start"
    //         ? "Start"
    //         : state === "Ongoing"
    //           ? "Pause"
    //           : state === "Paused"
    //             ? "Resume"
    //             : "Done";
    // };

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
                    {milestone.dailyGoalData[0].target} mins{" "}
                    {isGoalReached && "(Reached)"}
                </Text>
                <View
                    style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: 200,
                    }}
                >
                    <Text>Elapsed</Text>
                    <Text style={{ fontSize: 25 }}>
                        {focusHelper.formatSeconds(seconds)}
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={handleControls}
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
                    {/* <Text style={{ fontSize: 20 }}>
                        {focusHelper.checkState(
                            milestone.id,
                            activityId,
                            "JSX",
                        ) === "Start"
                            ? "Start" : focusHelper.checkState(milestone.id, activityId, "Loc") === "Ongoing" ? "Pause"
                            : "Paused"}
                    </Text> */}
                    <Text>
                        {/* {(() => {
                            // Using the function directly and using a handler both failed to rerun
                            const btnText = focusHelper.checkState(
                                milestone.id,
                                activityId,
                                "JSX",
                            );

                            return btnText === "Start"
                                ? "Start"
                                : btnText === "Ongoing"
                                  ? "Pause"
                                  : btnText === "Paused"
                                    ? "Resume"
                                    : "Done";
                        })()} */}
                        {focusHelper.checkState(milestone.id, activityId)}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
