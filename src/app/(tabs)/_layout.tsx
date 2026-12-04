import { Tabs } from "expo-router";
import { BookSearch, Image, Weight } from "lucide-react-native";

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="(workouts)/index"
                options={{
                    title: "Workouts",
                    tabBarIcon: () => <BookSearch />,
                }}
            />
            <Tabs.Screen
                name="(milestones)/milestones-screen"
                options={{ title: "Milestones", tabBarIcon: () => <Weight /> }}
            />
            <Tabs.Screen
                name="(image-sorting)/image-sorting-screen"
                options={{
                    title: "Image Sorting",
                    tabBarIcon: () => <Image />,
                }}
            />
        </Tabs>
    );
}
