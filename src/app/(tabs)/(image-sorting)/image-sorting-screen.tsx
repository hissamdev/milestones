import { useState } from "react";
import {
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SortImage = {
    path: string;
    delete: boolean;
    category: {
        name: string;
    } | null;
};

export default function ImageSortingScreen() {
    const categories = ["Clips", "Regular"];
    const [images, setImages] = useState<SortImage[]>([
        {
            path: "image-1",
            category: null,
            delete: false,
        },
        {
            path: "image-2",
            category: null,
            delete: false,
        },
        {
            path: "image-3",
            category: null,
            delete: false,
        },
        {
            path: "image-4",
            category: null,
            delete: false,
        },
        {
            path: "image-5",
            category: null,
            delete: false,
        },
        {
            path: "image-6",
            category: null,
            delete: false,
        },
        {
            path: "image-7",
            category: null,
            delete: false,
        },
        {
            path: "image-8",
            category: null,
            delete: false,
        },
        {
            path: "image-9",
            category: null,
            delete: false,
        },
        {
            path: "image-10",
            category: null,
            delete: false,
        },
        {
            path: "image-11",
            category: null,
            delete: false,
        },
        {
            path: "image-12",
            category: null,
            delete: false,
        },
    ]);

    const [selectedCategory, setSelectedCategory] = useState<
        SortImage["category"] | null
    >(null);
    const [selectDelete, setSelectDelete] = useState(false);
    const [selectedImages, setSelectedImages] = useState<SortImage[]>([]);

    const window = useWindowDimensions();

    const handleSelectImage = (img: SortImage) => {
        if (!selectedCategory && !selectDelete) return;

        if (selectedCategory) {
            setImages((prev) =>
                prev.map((i) =>
                    i.path === img.path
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
                i.path === img.path
                    ? {
                          ...i,
                          delete: true,
                      }
                    : {
                          ...i,
                      },
            ),
        );

        // const alreadySelected = selectedImages.find((i) => i.path === img.path);
        // if (!alreadySelected) {
        //     // Assign category for new images when a category is selected
        //     if (selectedCategory) {
        //         setSelectedImages((prev) => [
        //             { ...img, category: selectedCategory },
        //             ...prev,
        //         ]);
        //         return;
        //     }
        //     setSelectedImages((prev) => [img, ...prev]);
        //     return;
        // }
        // // Deselect item

        // setSelectedImages((prev) => [
        //     ...prev.filter((i) => i.path !== img.path),
        // ]);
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
                        key={img.path}
                        style={{
                            marginLeft: idx + 1 === images.length ? 0 : 0,
                            marginRight: idx + 1 === images.length ? "auto" : 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: (window.width - 20) / 5 - 5,
                            borderWidth: img.category ? 3 : 1,
                            borderRadius: 5,
                            aspectRatio: 1 / 1,
                            backgroundColor: img.delete ? "red" : "white",
                        }}
                    >
                        <Text style={{ fontSize: 12 }}>{img.path}</Text>
                        {img.category && <Text>{img.category.name}</Text>}
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
}
