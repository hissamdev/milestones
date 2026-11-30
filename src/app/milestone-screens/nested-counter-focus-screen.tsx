import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { focusEndTime } from "@/utils/milestones/focus-helpers";
import {
    createSubEntryTemplate,
    insertSubEntryData,
} from "@/utils/milestones/milestone-helpers";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pen, Plus, StopCircle } from "lucide-react-native";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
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
    const [showCreate, setShowCreate] = useState(false);
    const [subEntryName, setSubEntryName] = useState("");
    const router = useRouter();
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
                <Text style={{ marginTop: 20 }}>Sub entries</Text>
                {showCreate && (
                    <View
                        style={{
                            marginVertical: 5,
                            display: "flex",
                            flexDirection: "row",
                        }}
                    >
                        <TextInput
                            onChangeText={(text) => setSubEntryName(text)}
                            value={subEntryName}
                            style={{ borderWidth: 1, flex: 1 }}
                        />
                        <TouchableOpacity
                            onPress={() => {
                                createSubEntryTemplate(
                                    milestoneId,
                                    activityId,
                                    subEntryName,
                                );
                                setSubEntryName("");
                                setShowCreate(false);
                            }}
                        >
                            <Text>Create</Text>
                        </TouchableOpacity>
                    </View>
                )}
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
                    <TouchableOpacity
                        onPress={() => setShowCreate((prev) => !prev)}
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            aspectRatio: 1 / 1,
                            padding: 1,
                            borderWidth: 1,
                            borderStyle: "dashed",
                            borderRadius: 100,
                            borderColor: "orange",
                        }}
                    >
                        <Text>
                            <Plus size={16} color="orange" />
                        </Text>
                    </TouchableOpacity>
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
                    onPress={() => {
                        focusEndTime(milestoneId, dataId);
                        router.back();
                    }}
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
