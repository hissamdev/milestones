import { Directory } from "expo-file-system";

export function getImages(dirUri: string) {
    console.log("Getting directory");
    const directory = new Directory(dirUri);
    console.log("Directory retrieved");
    const start = performance.now();
    console.log("Accessing list", performance.now() - start);
    const items = directory.list();
    console.log("List accessed", performance.now() - start);
    // console.log("Constructing data");
    // const constructed = directory
    //     .list()
    //     .splice(0, 10)
    //     .map(
    //         (item): SortImage => ({
    //             imageUri: item.uri,
    //             category: null,
    //             delete: false,
    //         }),
    //     );
    // // console.log("Data made");
    // return constructed;
}
