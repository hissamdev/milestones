import NestedCounterHome from "@/components/screens/milestones/home-variants/nested-counter";
import Popup from "@/components/ui/Popup";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { MilestoneForm } from "@/types/milestone-types";
import { createMilestoneHelper } from "@/utils/milestones/milestone-helpers";
import { randomUUID } from "expo-crypto";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShallow } from "zustand/react/shallow";

export default function MilestonesScreen() {
    const { milestones, actions } = useMilestoneStore(
        useShallow((state) => ({
            milestones: state.milestones,
            actions: state.actions,
        })),
    );
    const [showCreate, setShowCreate] = useState(false);

    const [selActId, setSelActId] = useState("");
    const [selSubId, setSelSubId] = useState("");
    const [createMilestone, setCreateMilestone] = useState<MilestoneForm>({
        id: randomUUID(),
        name: "",
        type: "",
        categories: [],
    });
    const [names, setNames] = useState({
        activity: "",
        subEntry: "",
    });

    const router = useRouter();

    useEffect(() => {
        actions.loadMilestones();
    }, []);

    const constructActivity = () => {
        const newActivity: MilestoneForm["categories"][0] = {
            id: randomUUID(),
            milestoneId: createMilestone.id,
            name: names.activity,
            templates: [],
        };
        setCreateMilestone((prev) => ({
            ...prev,
            categories: [newActivity, ...prev.categories],
        }));
    };

    const constructSubEntry = () => {
        const newSubEntry: MilestoneForm["categories"][0]["templates"][0] = {
            id: randomUUID(),
            activityId: selActId,
            name: names.subEntry,
        };
        setCreateMilestone((prev) => ({
            ...prev,
            categories: prev.categories.map((a) =>
                a.id === selActId
                    ? {
                          ...a,
                          templates: [newSubEntry, ...a.templates],
                      }
                    : { ...a },
            ),
        }));
    };

    const components = {
        "nested-counter": NestedCounterHome,
    };

    return (
        <SafeAreaView>
            <ScrollView
                contentContainerStyle={{
                    paddingHorizontal: 15,
                    minHeight: "100%",
                }}
            >
                <View
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 5,
                        alignItems: "center",
                    }}
                >
                    <Text
                        style={{
                            fontSize: 22,
                            fontWeight: 800,
                            includeFontPadding: false,
                        }}
                    >
                        Milestones
                    </Text>
                    <TouchableOpacity
                        onPress={() => setShowCreate(true)}
                        style={{
                            padding: 1,
                            backgroundColor: "blue",
                            borderRadius: 2,
                        }}
                    >
                        <Text>
                            <Plus size={15} color="white" />
                        </Text>
                    </TouchableOpacity>
                </View>
                <Text>Track your daily activities and habits</Text>
                <View
                    style={{
                        marginTop: 30,
                    }}
                >
                    {milestones.map((m) => {
                        const Component = components[m.type];
                        return (
                            <View key={m.id}>
                                <Component id={m.id} />
                            </View>
                        );
                    })}
                </View>
            </ScrollView>
            <Popup visible={showCreate} onClose={() => setShowCreate(false)}>
                <View style={{ paddingVertical: 20, paddingHorizontal: 15 }}>
                    <Text>Create Milestone</Text>
                    <Text>Enter milestone name</Text>
                    <TextInput
                        onChangeText={(t) =>
                            setCreateMilestone((prev) => ({ ...prev, name: t }))
                        }
                        value={createMilestone.name}
                        placeholder="Enter milestone name..."
                        style={{
                            paddingTop: 0,
                            paddingBottom: 0,
                            borderWidth: 1,
                        }}
                    />
                    <View>
                        <TouchableOpacity
                            onPress={() =>
                                setCreateMilestone((prev) => ({
                                    ...prev,
                                    type: "nested-counter",
                                }))
                            }
                            style={{
                                backgroundColor:
                                    createMilestone.type === "nested-counter"
                                        ? "black"
                                        : "white",
                            }}
                        >
                            <Text>Nested counter</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={{ marginTop: 10 }}>
                        Plan your activities (Optional)
                    </Text>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: 5,
                        }}
                    >
                        <TextInput
                            onChangeText={(t) =>
                                !selActId
                                    ? setNames((prev) => ({
                                          ...prev,
                                          activity: t,
                                      }))
                                    : setCreateMilestone((prev) => ({
                                          ...prev,
                                          categories: prev.categories.map(
                                              (c) =>
                                                  c.id === selActId
                                                      ? {
                                                            ...c,
                                                            name: t,
                                                        }
                                                      : {
                                                            ...c,
                                                        },
                                          ),
                                      }))
                            }
                            value={
                                selActId
                                    ? createMilestone.categories.find(
                                          (c) => c.id === selActId,
                                      )!.name
                                    : names.activity
                            }
                            placeholder="Enter activity name..."
                            style={{
                                flex: 1,
                                paddingTop: 0,
                                paddingBottom: 0,
                                borderWidth: 1,
                            }}
                        />
                        <TouchableOpacity
                            disabled={!!selActId}
                            onPress={() => constructActivity()}
                            style={{ paddingHorizontal: 20, borderWidth: 1 }}
                        >
                            <Text>Create</Text>
                        </TouchableOpacity>
                    </View>
                    <View
                        style={{
                            marginTop: 10,
                            display: "flex",
                            flexDirection: "row",
                            gap: 5,
                        }}
                    >
                        {createMilestone.categories.map((a) => (
                            <TouchableOpacity
                                onPress={() =>
                                    setSelActId((prev) =>
                                        !prev
                                            ? a.id
                                            : prev === a.id
                                              ? ""
                                              : a.id,
                                    )
                                }
                                key={a.id}
                                style={{
                                    paddingHorizontal: 10,
                                    paddingVertical: 4,
                                    backgroundColor:
                                        a.id === selActId ? "black" : "white",
                                }}
                            >
                                <Text>{a.name}</Text>
                            </TouchableOpacity>
                        ))}

                        {/* <setCreateActivities
                            style={{
                                padding: 1,
                                borderWidth: 1,
                                borderStyle: "dashed",
                                borderColor: "orange",
                                borderRadius: 100,
                            }}
                        >
                            <Plus size={15} color="orange" />
                        </TouchableOpacity> */}
                    </View>
                    <Text style={{ marginTop: 10 }}>Sub entries</Text>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: 5,
                        }}
                    >
                        <TextInput
                            onChangeText={(text) =>
                                !selActId
                                    ? ""
                                    : !selSubId
                                      ? setNames((prev) => ({
                                            ...prev,
                                            subEntry: text,
                                        }))
                                      : setCreateMilestone((prev) => ({
                                            ...prev,
                                            categories: prev.categories.map(
                                                (c) =>
                                                    c.id === selActId
                                                        ? {
                                                              ...c,
                                                              templates:
                                                                  c.templates.map(
                                                                      (t) =>
                                                                          t.activityId ===
                                                                          selActId
                                                                              ? {
                                                                                    ...t,
                                                                                    name: text,
                                                                                }
                                                                              : {
                                                                                    ...t,
                                                                                },
                                                                  ),
                                                          }
                                                        : {
                                                              ...c,
                                                          },
                                            ),
                                        }))
                            }
                            value={
                                !selActId
                                    ? ""
                                    : !selSubId
                                      ? names.subEntry
                                      : createMilestone.categories
                                            .find((c) => c.id === selActId)!
                                            .templates.find(
                                                (t) => t.id === selSubId,
                                            )!.name
                            }
                            placeholder="Enter sub entry name..."
                            style={{
                                flex: 1,
                                paddingTop: 0,
                                paddingBottom: 0,
                                borderWidth: 1,
                            }}
                        />
                        <TouchableOpacity
                            disabled={!!selSubId}
                            onPress={() => {
                                constructSubEntry();
                                setNames((prev) => ({ ...prev, subEntry: "" }));
                            }}
                            style={{ paddingHorizontal: 20, borderWidth: 1 }}
                        >
                            <Text>Create</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ marginTop: 10 }}>
                        {selActId ? (
                            createMilestone.categories
                                .find((c) => c.id === selActId)!
                                .templates.map((t) => (
                                    <TouchableOpacity key={t.id}>
                                        <Text>{t.name}</Text>
                                    </TouchableOpacity>
                                ))
                        ) : (
                            <Text>
                                Select an activity to display sub entries
                            </Text>
                        )}
                    </View>
                    <TouchableOpacity
                        onPress={() => {
                            createMilestoneHelper(createMilestone);
                        }}
                        style={{ marginTop: "auto" }}
                    >
                        <Text>Create Milestone</Text>
                    </TouchableOpacity>
                </View>
            </Popup>
        </SafeAreaView>
    );
}
