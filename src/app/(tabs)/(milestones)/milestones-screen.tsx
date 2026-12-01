import CreateNCMilestone from "@/components/screens/milestones/CreateNCMilestone";
import DailyGoalsHome from "@/components/screens/milestones/home-variants/daily-goals";
import NestedCounterHome from "@/components/screens/milestones/home-variants/nested-counter";
import Popup from "@/components/ui/Popup";
import { useMilestoneStore } from "@/stores/milestones-store/milestones-store";
import { Plus } from "lucide-react-native";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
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
    useEffect(() => {
        actions.loadMilestones();
    }, []);

    const components = {
        "nested-counter": NestedCounterHome,
        "daily-goal": DailyGoalsHome,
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
                        display: "flex",
                        gap: 10,
                        marginTop: 30,
                    }}
                >
                    {milestones.map((m) => {
                        if (m.type === "nested-counter") return null;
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
                <CreateNCMilestone />
            </Popup>
        </SafeAreaView>
    );
}
