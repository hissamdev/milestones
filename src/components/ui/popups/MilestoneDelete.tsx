import { EllipsisVertical, Trash } from "lucide-react-native";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function MilestoneDelete({
    deleteFunction,
}: {
    deleteFunction: () => void;
}) {
    const [showOptions, setShowOptions] = useState(false);
    return (
        <View style={{ position: "relative" }}>
            <TouchableOpacity onPress={() => setShowOptions((prev) => !prev)}>
                <Text>
                    <EllipsisVertical size={16} />
                </Text>
            </TouchableOpacity>
            {showOptions && (
                <View
                    style={{
                        position: "absolute",
                        top: 25,
                        right: 0,
                        borderWidth: 1,
                        width: 100,
                        backgroundColor: "white",
                        zIndex: 100,
                    }}
                >
                    <TouchableOpacity
                        onPress={deleteFunction}
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 5,
                            paddingHorizontal: 10,
                            paddingVertical: 4,
                        }}
                    >
                        <Text>
                            <Trash size={15} />
                        </Text>
                        <Text>Delete</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}
