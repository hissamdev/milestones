import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import {
    createDummyTemplate,
    insertSubEntryData,
} from "@/utils/milestones/milestone-helpers";
import { useLocalSearchParams } from "expo-router";
import { Pen, Plus, StopCircle } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShallow } from "zustand/react/shallow";

export default function NestedCounterFocusScreen() {
    const {
        milestoneId,
        dataId,
        activityId,
    }: { milestoneId: string; dataId: string; activityId: string } =
        useLocalSearchParams();
    const { milestones, category, data } = useMilestoneStore(
        useShallow((state) => ({
            milestones: state.milestones,
            category: state.milestones
                .find((m) => m.id === milestoneId)!
                .categories.find((a) => a.id === activityId)!,
            data: state.milestones
                .find((m) => m.id === milestoneId)!
                .nestedCounterData.find((nc) => nc.id === dataId)!,
        })),
    );

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{ padding: 30, flex: 1 }}>
                <View style={{}}>
                    <Text style={{ fontSize: 20 }}>{data.activity!.name}</Text>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: 15,
                            alignItems: "center",
                        }}
                    >
                        <Text>
                            Start time:{" "}
                            {data.timestamp.toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </Text>
                        <TouchableOpacity
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 5,
                                alignItems: "center",
                                backgroundColor: "gray",
                                paddingHorizontal: 15,
                                paddingVertical: 3,
                                borderRadius: 100,
                            }}
                        >
                            <Text>
                                <Pen size={14} />
                            </Text>
                            <Text
                                style={{
                                    includeFontPadding: false,
                                    fontSize: 12,
                                }}
                            >
                                Change time
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <TouchableOpacity
                    onPress={() =>
                        createDummyTemplate(milestoneId, category.id)
                    }
                >
                    <Text>Debug</Text>
                </TouchableOpacity>
                <Text style={{ marginTop: 20 }}>Sub entries</Text>
                <View
                    style={{
                        marginTop: 5,
                        display: "flex",
                        flexDirection: "row",
                        gap: 10,
                    }}
                >
                    {category.templates.map((t) => (
                        <TouchableOpacity
                            onPress={() =>
                                insertSubEntryData(
                                    milestoneId,
                                    dataId,
                                    t,
                                    "nestedCounterData",
                                )
                            }
                            key={t.id}
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                paddingHorizontal: 10,
                                paddingVertical: 6,
                                backgroundColor: "white",
                                borderRadius: 100,
                            }}
                        >
                            <Text style={{ includeFontPadding: false }}>
                                <Plus size={16} color="#059669" />
                            </Text>
                            <Text
                                style={{
                                    includeFontPadding: false,
                                    fontSize: 16,
                                }}
                            >
                                {t.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={{ marginTop: 10 }}>Logs</Text>
                <View>
                    {data.subEntriesData.map((se) => (
                        <Text key={se.id}>
                            {se.template.name}{" "}
                            {se.timestamp.toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </Text>
                    ))}
                </View>
                <TouchableOpacity
                    style={{
                        marginTop: "auto",
                        display: "flex",
                        flexDirection: "row",
                        gap: 5,
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                        borderWidth: 1,
                        height: 40,
                        borderRadius: 5,
                        backgroundColor: "black",
                    }}
                >
                    <Text style={{ fontWeight: 500, color: "white" }}>
                        <StopCircle size={15} color="white" />
                    </Text>
                    <Text style={{ fontWeight: 500, color: "white" }}>
                        End Session
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
