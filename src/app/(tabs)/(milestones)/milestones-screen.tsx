import NestedCounterHome from "@/components/screens/milestones/home-variants/nested-counter";
import Popup from "@/components/ui/Popup";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { NestedMilestone } from "@/types/milestone-types";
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
    const [createCategories, setCreateCategories] = useState<
        NestedMilestone["categories"]
    >([]);
    const [selActId, setSelActId] = useState("");

    const router = useRouter();

    useEffect(() => {
        actions.loadMilestones();
    }, []);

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
                        placeholder="Enter milestone name..."
                        style={{
                            paddingTop: 0,
                            paddingBottom: 0,
                            borderWidth: 1,
                        }}
                    />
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
                            placeholder="Enter activity name..."
                            style={{
                                flex: 1,
                                paddingTop: 0,
                                paddingBottom: 0,
                                borderWidth: 1,
                            }}
                        />
                        <TouchableOpacity
                            style={{ paddingHorizontal: 20, borderWidth: 1 }}
                        >
                            <Text>Create</Text>
                        </TouchableOpacity>
                    </View>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: 5,
                        }}
                    >
                        {createCategories.map((c) => (
                            <>
                                <TouchableOpacity>
                                    <Text>{}</Text>
                                </TouchableOpacity>
                            </>
                        ))}
                        <TouchableOpacity
                            style={{
                                padding: 1,
                                borderWidth: 1,
                                borderStyle: "dashed",
                                borderColor: "orange",
                                borderRadius: 100,
                            }}
                        >
                            <Plus size={15} color="orange" />
                        </TouchableOpacity>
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
                            placeholder="Enter activity name..."
                            style={{
                                flex: 1,
                                paddingTop: 0,
                                paddingBottom: 0,
                                borderWidth: 1,
                            }}
                        />
                        <TouchableOpacity
                            style={{ paddingHorizontal: 20, borderWidth: 1 }}
                        >
                            <Text>Create</Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        {selActId ? (
                            createCategories
                                .find((a) => a.id === selActId)!
                                .templates.map((t) => (
                                    <TouchableOpacity>
                                        <Text>{t.name}</Text>
                                    </TouchableOpacity>
                                ))
                        ) : (
                            <Text>No sub entries for selected category</Text>
                        )}
                    </View>
                </View>
            </Popup>
        </SafeAreaView>
    );
}
