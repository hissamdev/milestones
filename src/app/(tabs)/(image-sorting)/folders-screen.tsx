import { Directory } from "expo-file-system";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FoldersScreen() {
    const [uri, setUri] = useState("");
    const [folder, setFolder] = useState<Directory | null>(null);

    const pickDirectory = async () => {
        try {
            const directory = await Directory.pickDirectoryAsync();
            if (directory.exists) {
                setUri(directory.uri);
                console.log(directory.uri);
                setFolder(directory);
            }

            return directory;
        } catch (err) {
            console.error(err);
        }
    };

    const router = useRouter();

    return (
        <SafeAreaView>
            <View>
                <Text>{uri}</Text>
                <TouchableOpacity
                    onPress={pickDirectory}
                    style={{
                        borderWidth: 1,
                        borderRadius: 3,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                    }}
                >
                    <Text>Pick directory</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        router.push(
                            "/images-screens/sorting-screen/image-sorting-screen",
                        );
                    }}
                    style={{
                        borderWidth: 1,
                        borderRadius: 3,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                    }}
                >
                    <Text>Images screen</Text>
                </TouchableOpacity>
            </View>
            <ScrollView>
                {/* {(() => {
                    if (!folder) return;
                    for (const item of folder.list()) {
                        if (item instanceof Directory) return;
                        return <Text>{item.name}</Text>;
                    }
                })()} */}
            </ScrollView>
        </SafeAreaView>
    );
}
