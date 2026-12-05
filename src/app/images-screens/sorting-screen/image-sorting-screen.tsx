import { getImages } from "@/utils/services/getImages";
import { useEffect, useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export type SortImage = {
    imageUri: string;
    delete: boolean;
    category: {
        name: string;
    } | null;
};

export default function ImageSortingScreen() {
    const window = useWindowDimensions();
    const uri =
        "content://com.android.externalstorage.documents/tree/primary%3APictures%2FScreenshots/";
    const categories = ["Clips", "Regular"];

    const [selectedCategory, setSelectedCategory] = useState<
        SortImage["category"] | null
    >(null);
    const [images, setImages] = useState<SortImage[]>([]);

    const [selectDelete, setSelectDelete] = useState(false);

    useEffect(() => {
        // const getImages = async () => {
        //     const directory = new Directory(uri);
        //     const files = directory.list();
        //     for (let i = 0; i < files.length; i += 50) {
        //         console.log("Current batch", i);
        //         const batch: SortImage[] = files.splice(i, i + 50).map(
        //             (i): SortImage => ({
        //                 imageUri: i.uri,
        //                 category: null,
        //                 delete: false,
        //             }),
        //         );
        //         setImages((prev) => [...prev, ...batch]);
        //         await new Promise((resolve) => setTimeout(resolve, 0));
        //     }
        // };
        // getImages();
        getImages(uri);
    }, []);

    const handleSelectImage = (img: SortImage) => {
        if (!selectedCategory && !selectDelete) return;

        if (selectedCategory) {
            setImages((prev) =>
                prev.map((i) =>
                    i.imageUri === img.imageUri
                        ? {
                              ...i,
                              category: selectedCategory,
                          }
                        : {
                              ...i,
                          },
                ),
            );
            return;
        }
        setImages((prev) =>
            prev.map((i) =>
                i.imageUri === img.imageUri
                    ? {
                          ...i,
                          delete: true,
                      }
                    : {
                          ...i,
                      },
            ),
        );
    };

    return (
        <SafeAreaView style={{ padding: 10 }}>
            <Text>Controls</Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 5 }}>
                <TouchableOpacity
                    style={{
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderWidth: 1,
                        borderRadius: 5,
                    }}
                >
                    <Text>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        setSelectedCategory(null);
                        setSelectDelete((prev) => (prev ? false : true));
                    }}
                    style={{
                        flex: 1,
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderWidth: 1,
                        borderRadius: 5,
                        backgroundColor: selectDelete ? "red" : "white",
                    }}
                >
                    <Text>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={{
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderWidth: 1,
                        borderRadius: 5,
                    }}
                >
                    <Text>Settings</Text>
                </TouchableOpacity>
            </View>
            <Text style={{ marginTop: 10 }}>Categories</Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 5 }}>
                {categories.map((c) => (
                    <TouchableOpacity
                        onPress={() => {
                            setSelectDelete((prev) => prev ?? false);
                            setSelectedCategory((prev) =>
                                prev?.name === c ? null : { name: c },
                            );
                        }}
                        key={c}
                        style={{
                            paddingHorizontal: 6,
                            paddingVertical: 2,
                            borderWidth: 1,
                            borderRadius: 5,
                            backgroundColor:
                                selectedCategory?.name === c ? "blue" : "white",
                        }}
                    >
                        <Text>{c}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text>Images</Text>
            <ScrollView contentContainerStyle={{ paddingBottom: 500 }}>
                <View
                    style={{
                        marginTop: 5,
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        rowGap: 6.25,
                        gap: 6.25,
                    }}
                >
                    {images.map((img, idx) => (
                        <TouchableOpacity
                            disabled={!selectedCategory && !selectDelete}
                            onPress={() => handleSelectImage(img)}
                            key={img.imageUri}
                            style={{
                                marginLeft: idx + 1 === images.length ? 0 : 0,
                                marginRight:
                                    idx + 1 === images.length ? "auto" : 0,

                                // Flex
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",

                                // Dynamic width
                                aspectRatio: 1 / 1,
                                width: (window.width - 20) / 5 - 5,

                                overflow: "hidden",
                                // borderWidth: img.category ? 3 : 1,
                                borderRadius: 5,
                            }}
                        >
                            <Image
                                source={{ uri: img.imageUri }}
                                style={{
                                    flex: 1,
                                    aspectRatio: 1,
                                    objectFit: "cover",
                                }}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
