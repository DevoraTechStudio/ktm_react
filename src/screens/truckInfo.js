import React, { useCallback, useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    Modal,
    PermissionsAndroid,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Header from "../componets/header";
import { Colors } from "../constant/colors";
import { Medium, Regular } from "../constant/styles";
import { IMAGES } from "../constant/images";
import { getData } from "../utils/storeData";
import ImageViewer from "react-native-image-zoom-viewer";
import apiConstant from "../api/apiConstant";
import FileViewer from "react-native-file-viewer";
import RNFS from "react-native-fs";
import Loader from "../componets/loder";
import axios from "axios";
import { useFocusEffect } from "@react-navigation/native";
const TruckInfo = () => {
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = React.useState(false);
    const [imagee, setImagee] = React.useState([(url = "")]);
    const [data, setData] = useState("");
    const DriverData = async () => {
        console.log('====44');
        const DriverData = await getData("DriverData");
        console.log('====', DriverData);

        const requestData = { token: DriverData.verifytoken, driverid: DriverData._id };
        axios({
            method: "post",
            url: apiConstant.updateapi,
            data: requestData,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            },
        })
            .then((res) => {
                console.log("loginnnnn", res.data.success);
                if (res.data.success) {
                    setLoading(false);
                    console.log("successssssss");
                    setData(res.data.driver.truckinfo);
                } else {
                    console.log("loginfalsennnn");
                    setLoading(false);
                    Alert.alert(res.data.message);
                }
            })
            .catch((err) => {
                setLoading(false);
                console.log("errorrrrrr", err);
            });
    };
    useEffect(() => {
        DriverData();
    }, []);
    useFocusEffect(
        useCallback(() => {
            DriverData(); // Fetch data when screen is focused
        }, []) // Dependencies
    );
    const truckData = [
        {
            id: "1",
            // name: 'Joshcarle',
            // tripmail: 'joshcarle@gmail.com',
            // invoiceNo: '+977 1234567895',
            // address:'Master Marg 14, Kathmandu 44600, Nepal',
            // bdate:'15/12/1990',
            // hiredate:'12/02/2023',
            tenderConfirmation: IMAGES.eye,
            tenderDownload: IMAGES.download,
            // proofOfDelivery: IMAGES.eye,
            // route: 'Edit',
            // appointmentTime:'12/02/2015',
            // checkinDate:'12/02/2015 at 14:00',
            // checkoutDate:'12/02/2015 at 14:30',
        },
    ];
    const documents = [
        {
            id: "1",
            title: "Registration",
            expiration: data?.truckregistrationexpiry,
            img: data?.truckregistration,
        },
        {
            id: "2",
            title: "Insurance",
            expiration: data?.truckinsuranceexpiry,
            img: data?.truckinsurance,
        },
        {
            id: "3",
            title: "DOT Inspection",
            expiration: data?.truckdotinspectionexpiry,
            img: data?.truckdotinspection,
        },
        {
            id: "4",
            title: "FMSCA Motor Carrier Certificate",
            expiration: data?.truckfmscaexpiry,
            img: data?.truckfmsca,
        },
        {
            id: "5",
            title: "IFTA License",
            expiration: data?.truckiftalicenseexpiry,
            img: data?.truckiftalicense,
        },
        {
            id: "6",
            title: "UCR Registration",
            expiration: data?.truckucrregistrationexpiry,
            img: data?.truckucrregistration,
        },
        {
            id: "7",
            title: "Kentucky Weigh Station Permit",
            expiration: data?.truckkentuckyexpiry,
            img: data?.truckkentucky,
        },
        {
            id: "8",
            title: "New York Hub Sticker",
            expiration: data?.trucknewyorkstickerexpiry,
            img: data?.trucknewyorksticker,
        },
        {
            id: "9",
            title: "Connecticut Hub Sticker",
            expiration: data?.truckconnecticutexpiry,
            img: data?.truckconnecticut,
        },
        {
            id: "10",
            title: "New Mexico Hub Sticker",
            expiration: data?.trucknewmexicoexpiry,
            img: data?.trucknewmexico,
        },
        {
            id: "11",
            title: "SCAC",
            expiration: data?.truckscacexpiry,
            img: data?.truckscac,
        },
        {
            id: "12",
            title: "BOC-3",
            expiration: data?.truckbocexpiry,
            img: data?.truckboc,
        },
        {
            id: "13",
            title: "ELD Manual",
            expiration: data?.truckeldmanualexpiry,
            img: data?.truckeldmanual,
        },
        {
            id: "14",
            title: "2290",
            expiration: data?.truck2290expiry,
            img: data?.truck2290,
        },
        {
            id: "15",
            title: "MCS-150",
            expiration: data?.truckmcsexpiry,
            img: data?.truckmcs,
        },
    ];
    const requestStoragePermission = async () => {
        if (Platform.OS === "android") {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: "Storage Permission",
                        message: "App needs access to your storage to download documents",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK",
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true;
    };
    const handleDownloadFile = async (url) => {
        const hasPermission = await requestStoragePermission();
        if (!hasPermission) {
            Alert.alert(
                "Permission Denied",
                "Cannot download file without permission"
            );
            return;
        }

        setLoading(true);
        const fileName = url.split("/").pop();
        const localFilePath =
            Platform.OS === "android"
                ? `${RNFS.DownloadDirectoryPath}/${fileName}` // Android download directory
                : `${RNFS.DocumentDirectoryPath}/${fileName}`; // iOS document directory

        try {
            // Download the file
            const downloadResult = await RNFS.downloadFile({
                fromUrl: url,
                toFile: localFilePath,
            }).promise;

            if (downloadResult.statusCode === 200) {
                Alert.alert("Success", "File downloaded successfully!");
                console.log("File saved to:", localFilePath);
            } else {
                Alert.alert("Error", "Failed to download file.");
            }
        } catch (error) {
            Alert.alert("Error", "Something went wrong while downloading.");
            console.error("File download error:", error);
        } finally {
            setLoading(false);
        }
    };
    const getMimeType = (fileName) => {
        const extension = fileName.split(".").pop().toLowerCase();
        const mimeTypes = {
            pdf: "application/pdf",
            png: "image/png",
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            doc: "application/msword",
            docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            xls: "application/vnd.ms-excel",
            xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            // Add more file types as needed
        };

        return mimeTypes[extension] || "application/octet-stream"; // Default MIME type
    };
    const handleFileOpen = async (url) => {
        setLoading(true);
        const fileName = url.split("/").pop(); // Extract the file name from the URL
        const localFilePath = `${RNFS.DocumentDirectoryPath}/${fileName}`; // Path to save the file locally
        const mimeType = getMimeType(fileName); // Get the MIME type based on the file extension

        try {
            // Download the file
            const downloadResult = await RNFS.downloadFile({
                fromUrl: url,
                toFile: localFilePath,
            }).promise;

            // Check if the download was successful
            if (downloadResult.statusCode === 200) {
                console.log("File downloaded successfully:", localFilePath);

                // Open the file using FileViewer with the correct MIME type
                FileViewer.open(localFilePath, {
                    showOpenWithDialog: true,
                    type: mimeType,
                })
                    .then(() => {
                        setLoading(false);
                        console.log("File opened successfully");
                    })
                    .catch((error) => {
                        setLoading(false);
                        console.error("Error opening file:", error);
                        Alert.alert(
                            "Error",
                            "No app found to open this file. Make sure an appropriate app is installed."
                        );
                    });
            } else {
                setLoading(false);
                Alert.alert("Oops...!", "somthing went wrong");
            }
        } catch (error) {
            setLoading(false);
            console.error("File download error:", error);
            Alert.alert("Oops...!", "somthing went wrong");
        }
    };
    const renderItem = ({ item }) => (
        <View style={styles.view}>
            <View>
                <Text style={styles.txt2}>{item.title}</Text>
                <Text style={styles.txt1}>Expiration Date: {item.expiration}</Text>
            </View>
            <TouchableOpacity
                disabled={!item.img && true}
                onPress={() => {
                    handleFileOpen(`${apiConstant.image}${item.img}`);
                    // setImagee([{ url: `${apiConstant.image}${item.img}` }])
                    // console.log('`${apiConstant.image}${item.img}`', `${apiConstant.image}${item.img}`);

                    // setVisible(true);
                }}
                style={{
                    height: 30,
                    width: 30,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderColor: Colors.border,
                    justifyContent: "center",
                    position: "absolute",
                    right: 35,
                }}
            >
                <Image
                    style={{ height: 16, width: 16, alignSelf: "center" }}
                    tintColor={!item.img ? Colors.gray : Colors.black}
                    source={truckData[0].tenderConfirmation}
                />
            </TouchableOpacity>
            <TouchableOpacity
                disabled={!item.img && true}
                onPress={() => {
                    handleDownloadFile(`${apiConstant.image}${item.img}`);
                }}
                style={{
                    height: 30,
                    width: 30,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderColor: Colors.border,
                    justifyContent: "center",
                    backgroundColor: !item.img ? Colors.gray : Colors.primary,
                }}
            >
                <Image
                    style={{ height: 16, width: 16, alignSelf: "center" }}
                    tintColor={Colors.white}
                    source={truckData[0].tenderDownload}
                />
            </TouchableOpacity>
        </View>
    );
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={"Trucks Info"} />
            {loading && <Loader />}
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <View style={styles.headerContainer}>
                        <View style={styles.headerRow}>
                            <Text style={styles.title}>#ktm{data.truckId}</Text>
                            <Text style={styles.plateNumber}>
                                Plate No.
                                <Text style={styles.plateNumberHighlight}>
                                    {" "}
                                    {data.truckplatenumber}
                                </Text>
                            </Text>
                        </View>
                    </View>

                    <FlatList
                        ListHeaderComponent={() => {
                            return (
                                <>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Modal Name</Text>
                                        <Text style={styles.plateNumber2}>{data.truckmodel}</Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Truck Year</Text>
                                        <Text style={styles.plateNumber2}>{data.truckyear}</Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Odometer Miles</Text>
                                        <Text style={styles.plateNumber2}>
                                            {data.truckodometer}
                                        </Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>VIN Number</Text>
                                        <Text style={styles.plateNumber2}>{data.truckvin}</Text>
                                    </View>
                                </>
                            );
                        }}
                        data={documents}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContentContainer}
                        ItemSeparatorComponent={() => {
                            return (
                                <View style={{ height: 1, backgroundColor: Colors.border }} />
                            );
                        }}
                    />
                    <Modal visible={visible} transparent={true}>
                        <>
                            <ImageViewer
                                imageUrls={imagee} // Array of images
                                enableSwipeDown={true} // Enables swipe down to close
                                onSwipeDown={() => setVisible(false)} // Closes the viewer on swipe down
                                onCancel={() => setVisible(false)} // Closes the viewer on cancel
                                renderIndicator={(currentIndex, allSize) => (
                                    <>
                                        {allSize > 1 && (
                                            <View style={{ position: "absolute", top: 20, left: 20 }}>
                                                <Text
                                                    style={{
                                                        color: Colors.white,
                                                        fontSize: 15,
                                                        fontFamily: Regular,
                                                    }}
                                                >
                                                    {currentIndex} / {allSize}
                                                </Text>
                                            </View>
                                        )}
                                        <TouchableOpacity
                                            onPress={() => setVisible(false)}
                                            style={{ position: "absolute", top: 20, right: 30 }}
                                        >
                                            <Text style={{ color: Colors.white, fontSize: 25 }}>
                                                X
                                            </Text>
                                        </TouchableOpacity>
                                    </>
                                )}
                            />
                        </>
                    </Modal>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 30,
        overflow: "hidden",
        marginBottom: 20,
    },
    headerContainer: {
        borderBottomWidth: 1,
        paddingHorizontal: 20,
        borderColor: Colors.border,
        paddingBottom: 10,
        backgroundColor: "#FAFBFE",
        paddingTop: 15,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 5,
    },
    headerRow2: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    title: {
        fontSize: 15,
        fontFamily: Medium,
        color: Colors.black,
    },
    title2: {
        fontSize: 15,
        fontFamily: Medium,
        color: Colors.gray7,
        marginTop: 20,
    },
    plateNumber: {
        fontSize: 14,
        fontFamily: Medium,
        color: Colors.bluegray,
    },
    plateNumber2: {
        fontSize: 13,
        fontFamily: Regular,
        color: Colors.black,
        marginTop: 20,
    },
    plateNumberHighlight: {
        color: Colors.primary,
    },
    listContentContainer: {
        paddingHorizontal: 20,
    },
    txt1: {
        fontSize: 13,
        fontFamily: Medium,
        color: Colors.gray7,
    },
    txt2: {
        fontSize: 13,
        fontFamily: Medium,
        color: Colors.primary,
    },
    view: {
        flexDirection: "row",
        marginTop: 15,
        justifyContent: "space-between",
        borderColor: Colors.border,
        paddingBottom: 10,
    },
});

export default TruckInfo;
