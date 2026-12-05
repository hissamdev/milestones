import MilestoneDelete from "@/components/ui/popups/MilestoneDelete";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import {
    deleteOneSubEntry,
    deleteSubEntryTemplate,
} from "@/utils/milestones/delete-helpers";
import { focusEndTime } from "@/utils/milestones/focus-helpers";
import {
    createSubEntryTemplate,
    insertSubEntryData,
} from "@/utils/milestones/milestone-helpers";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pen, Plus, StopCircle, Trash } from "lucide-react-native";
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

    const [deleteMode, setDeleteMode] = useState(false);
    const router = useRouter();

    const handleDeleteMode = () => {};

    return (
        <SafeAreaView
            style={{ paddingTop: 20, paddingHorizontal: 10, flex: 1 }}
        >
            <View style={{ flex: 1 }}>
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
                <View
                    style={{
                        marginTop: 20,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 5,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: 500,
                                textTransform: "uppercase",
                            }}
                        >
                            Sub entries
                        </Text>
                        <TouchableOpacity
                            onPress={() => setShowCreate((prev) => !prev)}
                            style={{
                                padding: 0.5,
                                backgroundColor: "blue",
                                borderRadius: 2,
                            }}
                        >
                            <Text>
                                <Plus size={14} color="white" />
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <MilestoneDelete
                        deleteFunction={() => setDeleteMode((prev) => !prev)}
                    />
                </View>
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
                        marginTop: 8,
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: 5,
                    }}
                >
                    {category.templates.map((t) => (
                        <TouchableOpacity
                            onPress={() => {
                                if (!deleteMode) {
                                    insertSubEntryData(
                                        milestoneId,
                                        dataId,
                                        t,
                                        "nestedCounterData",
                                    );
                                    return;
                                }
                                deleteSubEntryTemplate(
                                    milestoneId,
                                    activityId,
                                    t.id,
                                    "nestedCounterData",
                                );
                            }}
                            key={t.id}
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                paddingHorizontal: 10,
                                paddingVertical: 4,
                                backgroundColor: "white",
                                borderRadius: 5,
                            }}
                        >
                            <Text style={{ includeFontPadding: false }}>
                                {deleteMode ? (
                                    <Trash size={15} color="#ff3939" />
                                ) : (
                                    <Plus size={15} color="#059669" />
                                )}
                            </Text>
                            <Text
                                style={{
                                    includeFontPadding: false,
                                    fontSize: 14,
                                }}
                            >
                                {t.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <Text
                    style={{
                        marginTop: 30,
                        fontSize: 14,
                        fontWeight: 500,
                        textTransform: "uppercase",
                    }}
                >
                    Data Logs
                </Text>
                <View style={{ marginTop: 10 }}>
                    {data.subEntriesData.map((se, seIdx) => (
                        <View
                            key={se.id}
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                backgroundColor:
                                    (seIdx + 1) % 2 !== 0
                                        ? "#ececec"
                                        : "transparent",
                                gap: 10,
                            }}
                        >
                            <View
                                style={{
                                    flex: 1,
                                    paddingVertical: 5,
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 5,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        color: "#353535",
                                        fontWeight: 500,
                                    }}
                                >
                                    {se.timestamp.toLocaleTimeString("en-US", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </Text>
                                <Text>{se.template.name}</Text>
                            </View>
                            <MilestoneDelete
                                deleteFunction={() =>
                                    deleteOneSubEntry(
                                        milestoneId,
                                        dataId,
                                        se.id,
                                        "nestedCounterData",
                                    )
                                }
                            />
                        </View>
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
