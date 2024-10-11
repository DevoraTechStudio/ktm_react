import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  Pressable,
  Platform,
  PermissionsAndroid,
} from "react-native";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { Bold, Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import DatePicker from "react-native-date-picker";
import CustomButton from "../componets/button";
// import Modal from "react-native-modal";
import Input from "../componets/input";
import { widthPercentageToDP } from "react-native-responsive-screen";
import DateInput from "../componets/dateinput";
import { getData } from "../utils/storeData";
import axios from "axios";
import apiConstant from "../api/apiConstant";
import Loader from "../componets/loder";
import Vector from "../componets/vector";
import ImageViewer from "react-native-image-zoom-viewer";
import Modal from "react-native-modal";
import FileViewer from "react-native-file-viewer";
import RNFS from "react-native-fs";
// import mime from 'mime-types';  // Import mime-types

const deliveries = [
  {
    id: "1",
    name: "Eduardo Dutra",
    tripId: "#007237AERF",
    locations: [
      "8HF8+78C, Jyamrukkot 33200, Nepal",
      "8GFV+6C, Beni 33200, Nepal",
    ],
    invoiceNo: "-- --",
    invoiceSubmitted: "No",
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    lumperFees: "Approve",
    lumperFeesProof: IMAGES.eye,
    route: "En Route",
    title1: "Invoice No.",
    title2: "Invoice Submitted",
    title3: "Tender Confirmation",
    title4: "Proof of Delivery",
    title5: "Lumper Fees",
    title6: "Lumper Fees Proof",
    eye: true,
  },
  {
    id: "2",
    name: "Eduardo Dutra",
    tripId: "#007237AERF",
    locations: [
      "8HF8+78C, Jyamrukkot 33200, Nepal",
      "8GFV+6C, Beni 33200, Nepal",
      "G4VC+HQ7, Bhimphedi 44100, Nepal",
    ],
    invoiceNo: "Aiony Haust",
    invoiceSubmitted: "17/07/2024",
    tenderConfirmation: "20/07/2024",
    route: "Booked",
    title1: "Manger Name",
    title2: "Trip Start Date",
    title3: "Trip End Date",
    eye: false,
    title1: "Invoice No.",
    title2: "Invoice Submitted",
    title3: "Tender Confirmation",
    title4: "Proof of Delivery",
    title5: "Lumper Fees",
    title6: "Lumper Fees Proof",
  },
];

const Delivery = ({ navigation }) => {
  const options = [
    "Booked",
    "Ready",
    "En Route",
    "On Hold",
    "Delivered",
    "Invoiced",
    "Paid",
    "Cancelled",
  ];

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const [newExpense, setNewExpense] = useState({ date1: "", date2: "" });
  const [expenses, setExpenses] = useState([]);
  const [eventDate, setEventDate] = useState([]);
  const [deliverisData, setdeliverisData] = useState([]);
  // console.log('deliverisData',deliverisData);
  const [visible, setVisible] = React.useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [modalVisible3, setModalVisible3] = useState(false);
  const [imagee, setImagee] = React.useState([(url = "")]);
  const [selectdata, setSelectData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    checkInDate: "",
    checkOutDate: "",
  });
  const [downloadProgress, setDownloadProgress] = useState(0);

  // const downloadFile = async (item) => {
  //   const url = "https://example.com/file.pdf"; // Replace with your file URL
  //   const fileName = url.split('/').pop();  // Extract file name from the URL
  //   const localFilePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;  // Define the local path where the file will be saved

  //   const hasPermission = await requestStoragePermission();  // Request storage permission on Android

  //   if (!hasPermission) {
  //     Alert.alert("Permission Denied", "Storage permission is required to download files.");
  //     return;
  //   }

  //   try {
  //     // Start the file download
  //     const download = RNFS.downloadFile({
  //       fromUrl: url,
  //       toFile: localFilePath,
  //       progress: (res) => {
  //         // Progress callback to update UI or track progress
  //         const progressPercent = (res.bytesWritten / res.contentLength) * 100;
  //         setDownloadProgress(Math.round(progressPercent));
  //         console.log(`Progress: ${progressPercent}%`);
  //       },
  //       progressDivider: 10,  // Update progress after every 10% of download
  //     });

  //     const result = await download.promise;

  //     if (result.statusCode === 200) {
  //       Alert.alert("Download Success", `File downloaded to ${localFilePath}`);
  //       console.log('File downloaded successfully:', localFilePath);
  //     } else {
  //       Alert.alert("Download Failed", `Failed to download file. Status code: ${result.statusCode}`);
  //     }
  //   } catch (error) {
  //     console.error("File download error:", error);
  //     Alert.alert("Error", "File download failed");
  //   }
  // };
  const downloadFile = async (deliveryproofs) => {
    // Request permission on Android (not required for iOS)
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.log("Storage permission denied");
        return;
      }
    }
    for (let proof of deliveryproofs) {
      const fileUrl = `${apiConstant.image}${proof.tenderimg}`;
      const fileName = proof.tenderimg;
      const downloadDest = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      try {
        const result = await RNFS.downloadFile({
          fromUrl: fileUrl,
          toFile: downloadDest,
        }).promise;

        console.log(`File downloaded successfully: ${downloadDest}`, result);
      } catch (error) {
        console.log(`Error downloading file ${fileName}:`, error);
      }
    }
  };
  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };
  const addExpense = () => {
    if (newExpense.selectedImage && newExpense.date1 && newExpense.date2) {
      setExpenses([...expenses, newExpense]);
      setNewExpense({ date1: "" });
      toggleModal();
    } else {
      Alert.alert("Please fill in all required fields.");
    }
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const handleOption = (option) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((item) => item !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };
  const formatDateToDDMMYYYY = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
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
  // const handleFileOpen = async (url) => {
  //   const fileName = url.split('/').pop();  // Get the file name from URL
  //   const localFilePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;  // Path to save the file locally

  //   try {
  //     // Download the file to local storage
  //     const downloadResult = await RNFS.downloadFile({
  //       fromUrl: url,
  //       toFile: localFilePath,
  //     }).promise;

  //     if (downloadResult.statusCode === 200) {
  //       // If download is successful, open the file
  //       FileViewer.open(localFilePath)
  //         .then(() => {
  //           console.log('File opened successfully');
  //         })
  //         .catch((error) => {
  //           console.error('Error opening file', error);
  //           Alert.alert('Error opening file', error.message);
  //         });
  //     } else {
  //       Alert.alert('Download Failed', 'Failed to download the file');
  //     }
  //   } catch (error) {
  //     console.error('File download error:', error);
  //     Alert.alert('Error downloading file', error.message);
  //   }
  // };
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
        Alert.alert("Download Failed", "Failed to download the file");
      }
    } catch (error) {
      setLoading(false);
      console.error("File download error:", error);
      Alert.alert("Error", "Failed to download the file");
    }
  };
  const handleConfirmDate = (selectedDate) => {
    const formattedDate = formatDateToDDMMYYYY(selectedDate);
    setDate(selectedDate);
    setDatePickerVisible(false);
    setEventDate(formattedDate);
  };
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
  const handleDownloadFiles = async (urls) => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert(
        "Permission Denied",
        "Cannot download files without permission"
      );
      return;
    }

    setLoading(true);

    try {
      // Use Promise.all to download all files concurrently
      await Promise.all(
        urls.map(async (url) => {
          const fileName = url.split("/").pop();
          const localFilePath =
            Platform.OS === "android"
              ? `${RNFS.DownloadDirectoryPath}/${fileName}` // Android download directory
              : `${RNFS.DocumentDirectoryPath}/${fileName}`; // iOS document directory

          // Download the file
          const downloadResult = await RNFS.downloadFile({
            fromUrl: url,
            toFile: localFilePath,
          }).promise;

          if (downloadResult.statusCode === 200) {
            console.log("File saved to:", localFilePath);
          } else {
            throw new Error(`Failed to download file from ${url}`);
          }
        })
      );

      Alert.alert("Success", "All files downloaded successfully!");
    } catch (error) {
      Alert.alert("Error", "Something went wrong while downloading files.");
      console.error("File download error:", error);
    } finally {
      setLoading(false);
    }
  };
  const renderDelivery = ({ item }) => (
    <>
      <View
        style={{
          marginHorizontal: 24,
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 7,
          paddingBottom: 15,
          marginTop: 30,
          overflow: "hidden",
          marginBottom:
            item.id === deliverisData?.drivertrips.length - 1 ? 20 : 0,
        }}
      >
        <View
          style={{
            borderBottomWidth: 1,
            paddingHorizontal: 20,
            borderColor: Colors.border,
            paddingBottom: 10,
            backgroundColor: "#FAFBFE",
            paddingTop: 15,
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate("Order", { item: item })}
          >
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: Medium,
                  color: Colors.black,
                }}
              >
                {item.drivername.firstname}
              </Text>
              <View
                style={{
                  height: 34,
                  width: 87,
                  justifyContent: "center",
                  backgroundColor:
                    item.tripstatus == 0
                      ? "#e7772c1a"
                      : item.tripstatus == 1
                        ? "#e7772c1a"
                        : "#2ab3001a",
                  borderRadius: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: Regular,
                    color:
                      item.tripstatus == 0
                        ? "#e7772c"
                        : item.tripstatus == 1
                          ? "#e7772c"
                          : "#2ab300",
                    alignSelf: "center",
                  }}
                >
                  {item.tripstatus == 0
                    ? "Pending"
                    : item.tripstatus == 1
                      ? "En Route"
                      : item.tripstatus == 2
                        ? "Deliverd"
                        : ""}
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.primary,
                top: -9,
              }}
            >
              {"#Ktm" + item.uniquetripid}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <View>
                {item.stops.map((location, index) => (
                  <>
                    <View
                      key={index}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: 237,
                        marginTop: index === 0 ? 9 : 10,
                      }}
                    >
                      <Image
                        tintColor={
                          location.stoptype == 'delivery' ? Colors.green : Colors.primary
                        }
                        source={IMAGES.round}
                        style={{ height: 20, width: 20 }}
                      />
                      <Text
                        style={{
                          fontSize: 13,
                          fontFamily: Medium,
                          color: Colors.black,
                          paddingLeft: 10,
                          width: 290,
                        }}
                      >
                        {location.stopadress}
                      </Text>
                    </View>
                    {index !== item.stops.length - 1 ? (
                      <View>
                        <Image
                          style={{ height: 22, width: 15, left: 2.5, top: 5 }}
                          tintColor={Colors.black}
                          source={IMAGES.arrow}
                        />
                      </View>
                    ) : (
                      ""
                    )}
                  </>
                ))}
              </View>
            </View>
          </TouchableOpacity>
        </View>
        {/* {item.tripstatus == 1 ? ( */}
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>Invoice No.</Text>
            <Text style={styles.txt}>-- --</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Invoice Submitted</Text>
            <Text
              style={[
                styles.txt,
                {
                  color:
                    item.invoiceSubmitted === "Yes" ? Colors.green : Colors.red,
                },
              ]}
            >
              {item.invoiceSubmitted}No
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Tender Confirmation</Text>
            <TouchableOpacity
              disabled={item.tenderimg.length <= 0 && true}
              // onPress={() => setModalVisible1(true)}
              onPress={() => {
                setSelectData(item.tenderimg);
                setModalVisible1(true);
                // setImagee([{ url: `${apiConstant.image}${item.tenderimg[0].tenderimg}` }])
                // setVisible(true);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 38,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={item.tenderimg.length <= 0 ? Colors.gray : Colors.black}
                source={IMAGES.eye}
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={item.tenderimg.length <= 0 && true}
              onPress={() => {
                console.log("item.tenderimg", item.tenderimg);

                const tenderImages = item.tenderimg.map(
                  (img) => `${apiConstant.image}${img.tenderimg}`
                );
                console.log("tenderImagestenderImages", tenderImages);

                handleDownloadFiles(tenderImages);
                // downloadFile(item.tenderimg)
              }}
              // onPress={() => downloadFile(item.tenderimg)}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: item.tenderimg.length <= 0 ? Colors.gray : Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={IMAGES.download}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Proof of Delivery</Text>
            <TouchableOpacity
              disabled={item.deliveryproof.length <= 0 && true}
              onPress={() => {
                setSelectData(item.deliveryproof);
                setModalVisible2(true);
                // setImagee([
                //   { url: `${apiConstant.image}${item.deliveryproof}` },
                // ]);
                // setVisible(true);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 50,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={item.deliveryproof.length <= 0 ? Colors.gray : Colors.black}
                source={IMAGES.eye}
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={item.deliveryproof.length <= 0 && true}
              onPress={() => {
                console.log("item.tenderimg", item.deliveryproof);

                const tenderImages = item.deliveryproof.map(
                  (img) => `${apiConstant.image}${img.deliveryproof}`
                );
                console.log("tenderImagestenderImages", tenderImages);

                handleDownloadFiles(tenderImages);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: item.deliveryproof.length <= 0 ? Colors.gray : Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={IMAGES.download}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Lumper Fees</Text>
            <View
              style={{
                backgroundColor:
                  item.lumperFees === "Approve" ? "#E5F4E5" : "#E8F6F7",
                padding: 8,
                borderRadius: 5,
                bottom: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: SemiBold,
                  color: item.lumperFees === "Approve" ? "#2AB300" : "#16A3AD",
                }}
              >
                {item.lumperFees}Approve
              </Text>
            </View>
          </View>
          <View style={[styles.view, { borderBottomWidth: 0 }]}>
            <Text style={styles.txt1}>Lumper Fees Proof</Text>
            <TouchableOpacity
              disabled={item.lumperfee.length <= 0 && true}
              onPress={() => {
                // console.log('lumperfee',item.lumperfee.length);

                setSelectData(item.lumperfee);
                setModalVisible3(true);
                // setImagee([
                //   { url: `${apiConstant.image}${item.lumperfeephoto}` },
                // ]);
                // setVisible(true);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 45,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                // tintColor={Colors.black}
                tintColor={item.lumperfee.length <= 0 ? Colors.gray : Colors.black}
                source={IMAGES.eye}
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={item.lumperfee.length <= 0 && true}
              onPress={() => {

                const tenderImages = item.lumperfee.map(
                  (img) => `${apiConstant.image}${img.lumperfee}`
                );

                handleDownloadFiles(tenderImages);
                // downloadFile(item.tenderimg)
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: item.lumperfee.length <= 0 ? Colors.gray : Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={IMAGES.download}
              />
            </TouchableOpacity>
          </View>
        </View>
        {/* ) : (
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>Manger Name</Text>
            <Text style={styles.txt}>Aiony Haust</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Trip Start Date</Text>
            <Text style={styles.txt}>{item.tripstartdate}</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Trip End Date</Text>
            <Text style={styles.txt}>{item.tripenddate}</Text>
          </View>
        </View>
      )} */}
      </View>
      <Modal
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        // animationType="slide"
        transparent={true}
        visible={modalVisible1}
      // onRequestClose={() => {
      //   Alert.alert("Modal has been closed.");
      //   setModalVisible1(!modalVisible1);
      // }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderBottomWidth: 0.8,
                borderColor: Colors.gray1,
              }}
            >
              <Text style={styles.modalText}>Tender Confirmation</Text>
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible1(!modalVisible1)}
              >
                <Text style={styles.textStyle}>X</Text>
              </Pressable>
            </View>
            {/* <FlatList data={item.tenderimg} renderItem={({ item, index }) => { */}
            <FlatList
              data={selectdata}
              renderItem={({ item, index }) => {
                const fileType = item.tenderimg?.endsWith(".pdf")
                  ? "document"
                  : "image";
                return (
                  <View style={{ paddingHorizontal: 20, marginTop: 15 }}>
                    <Text style={{ fontFamily: Regular, color: "black" }}>
                      Tender Confirmation {index + 1}
                    </Text>

                    <TouchableOpacity
                      onPress={() =>
                        handleFileOpen(
                          `${apiConstant.image}${item.tenderimg}`,
                        )
                      }
                      style={{ alignSelf: "center", marginTop: 10 }}
                    >
                      <Image
                        style={{
                          resizeMode: "stretch",
                          height: 60,
                          width: 60,
                          borderColor: Colors.gray,
                          borderWidth: 1,
                          borderRadius: 6,
                        }}
                        defaultSource={IMAGES.doc}
                        source={{
                          uri: `${apiConstant.image}${item.tenderimg}`,
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </View>
        </View>
      </Modal>
      <Modal
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        // animationType="slide"
        transparent={true}
        visible={modalVisible2}
      // onRequestClose={() => {
      //   Alert.alert("Modal has been closed.");
      //   setModalVisible1(!modalVisible1);
      // }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderBottomWidth: 0.8,
                borderColor: Colors.gray1,
              }}
            >
              <Text style={styles.modalText}>Proof of Delivery</Text>
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible2(!modalVisible2)}
              >
                <Text style={styles.textStyle}>X</Text>
              </Pressable>
            </View>
            {/* <FlatList data={item.tenderimg} renderItem={({ item, index }) => { */}
            <FlatList
              data={selectdata}
              renderItem={({ item, index }) => {
                const fileType = item.deliveryproof?.endsWith(".pdf")
                  ? "document"
                  : "image";
                return (
                  <View style={{ paddingHorizontal: 20, marginTop: 15 }}>
                    <Text style={{ fontFamily: Regular, color: "black" }}>
                      Proof of Delivery {index + 1}
                    </Text>

                    <TouchableOpacity
                      onPress={() =>
                        handleFileOpen(
                          `${apiConstant.image}${item.deliveryproof}`
                        )
                      }
                      style={{ alignSelf: "center", marginTop: 10 }}
                    >
                      <Image
                        style={{
                          resizeMode: "stretch",
                          height: 60,
                          width: 60,
                          borderColor: Colors.gray,
                          borderWidth: 1,
                          borderRadius: 6,
                        }}
                        defaultSource={IMAGES.doc}
                        source={{
                          uri: `${apiConstant.image}${item.deliveryproof}`,
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </View>
        </View>
      </Modal>
      <Modal
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        // animationType="slide"
        transparent={true}
        visible={modalVisible3}
      // onRequestClose={() => {
      //   Alert.alert("Modal has been closed.");
      //   setModalVisible1(!modalVisible1);
      // }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderBottomWidth: 0.8,
                borderColor: Colors.gray1,
              }}
            >
              <Text style={styles.modalText}>Lumper Fees</Text>
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible3(!modalVisible3)}
              >
                <Text style={styles.textStyle}>X</Text>
              </Pressable>
            </View>
            {/* <FlatList data={item.tenderimg} renderItem={({ item, index }) => { */}
            <FlatList
              bounces={false}
              data={selectdata}
              renderItem={({ item, index }) => {
                const fileType = item.lumperfee?.endsWith(".pdf")
                  ? "document"
                  : "image";
                return (
                  <View style={{ paddingHorizontal: 20, marginTop: 15 }}>
                    <Text style={{ fontFamily: Regular, color: "black" }}>
                      Lumper Fees {index + 1}
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        handleFileOpen(`${apiConstant.image}${item.lumperfee}`)
                      }
                      style={{ alignSelf: "center", marginTop: 10 }}
                    >
                      <Image
                        style={{
                          resizeMode: "stretch",
                          height: 60,
                          width: 60,
                          borderColor: Colors.gray,
                          borderWidth: 1,
                          borderRadius: 6,
                        }}
                        defaultSource={IMAGES.doc}
                        source={{
                          uri: `${apiConstant.image}${item.lumperfee}`,
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
  const renderOption = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.option,
        selectedOptions.includes(item) && styles.selectedOption,
        { marginRight: 10, marginBottom: 10 },
      ]}
      onPress={() => handleOption(item)}
    >
      <Text
        style={[
          styles.optionText,
          selectedOptions.includes(item) && styles.selectedOptionText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );
  const handlegetdeliveriesApi = async () => {
    setLoading(true);
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.drivercompletetrip, requestData);
      // console.log(res.data.drivertrips, "@handlegetdeliveriesApi");
      if (res.data.success) {
        setLoading(false);
        // setLoading.log("handlegetdeliveriesApi", DriverData._id);
        setdeliverisData(res.data);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.log("error", err);

      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  useEffect(() => {
    handlegetdeliveriesApi();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Deliveries"}
        endimage={IMAGES.hdate}
      // plus={toggleModal}
      />
      {loading && <Loader />}
      {/* <DatePicker
        modal
        open={isDatePickerVisible}
        date={date}
        mode="date"
        onConfirm={(selectedDate) => handleConfirmDate(selectedDate)}
        onCancel={() => setDatePickerVisible(false)}
      /> */}
      {/* <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                selectedOptions.includes(option) && styles.selectedOption,
              ]}
              onPress={() => handleOption(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOptions.includes(option) && styles.selectedOptionText,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView> */}

      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        bounces={false}
        data={deliverisData.drivertrips}
        // data={deliveries}
        renderItem={renderDelivery}
        ListEmptyComponent={() => (
          <View style={{ marginTop: 25 }}>
            <Vector
              discriprion={"You haven`t made any deliveries yet!"}
              titile={"No Delivery Yet!"}
            />
          </View>
        )}
      />
      <View style={{ marginBottom: 20 }} />
      <DatePicker
        modal
        open={isDatePickerVisible}
        date={date}
        mode="date"
        onConfirm={(selectedDate) => handleConfirmDate(selectedDate)}
        onCancel={() => setDatePickerVisible(false)}
      />
      <Modal visible={visible} transparent={true}>
        <ImageViewer
          imageUrls={imagee} // Array of images
          enableSwipeDown={true} // Enables swipe down to close
          onSwipeDown={() => setVisible(false)} // Closes the viewer on swipe down
          onCancel={() => setVisible(false)} // Closes the viewer on cancel
          renderIndicator={(currentIndex, allSize) => (
            <Text
              style={{ color: Colors.white, fontSize: 15, fontFamily: Regular }}
            >
              {currentIndex} / {allSize}
            </Text>
          )}
        />
      </Modal>
    </SafeAreaView>
  );
};

export default Delivery;

const styles = StyleSheet.create({
  txt: {
    fontSize: 13,
    fontFamily: Regular,
    color: Colors.black,
  },
  txt1: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  view: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 10,
  },
  optionsContainer: {
    flexDirection: "row",
    marginTop: 24,
    marginHorizontal: 24,
    justifyContent: "space-between",
    // width: "100%",
    // height: 80,
  },
  option: {
    width: 100,
    height: 40,
    alignItems: "center",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    paddingTop: 12,
  },
  selectedOption: {
    backgroundColor: Colors.primary,
  },
  optionText: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Medium,
  },
  selectedOptionText: {
    color: Colors.white,
  },
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 25,
  },
  modalContent: {
    // marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  modalTitle2: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 20,
  },
  closeButton: {
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  closeIcon: {
    height: 24,
    width: 24,
  },

  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  cameraImage: {
    height: 50,
    width: 50,
    borderRadius: 7,
    top: 5,
  },
  expenseText: {
    fontSize: 13,
    fontFamily: Regular,
    marginBottom: 5,
    color: Colors.gray7,
  },
  modalAction: {
    padding: 10,
    fontSize: 16,
    color: Colors.primary,
  },
  dateTimeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    // marginVertical: 10,
    // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
  },
  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // marginVertical: 10,
    // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // marginTop: 22,
  },
  modalView: {
    // margin: 20,
    backgroundColor: "white",
    borderRadius: 5,

    // alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "80%",
    height: "60%",
    paddingBottom: 20,
  },
  button: {
    borderRadius: 5,
    elevation: 2,
    height: 30,
    width: 30,
    justifyContent: "center",
  },
  buttonClose: {
    backgroundColor: Colors.primary,
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: Bold,
    fontSize: 18,
  },
  modalText: {
    // marginBottom: 15,
    textAlign: "center",
    fontFamily: Regular,
    color: Colors.black,
  },
  documentIcon: {
    height: 35,
    width: 35,
    justifyContent: "center",
    alignSelf: "center",
  },
  documentText: {
    fontSize: 10,
    fontFamily: Regular,
    color: Colors.black,
    alignSelf: "center",
    // marginTop: 20,
  },
});
{
  /* <Modal
isVisible={isModalVisible}
onBackdropPress={toggleModal}
style={styles.modal}
>
<View style={styles.modalContent}>
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginHorizontal: 24,
    }}
  >
    <Text style={styles.modalTitle}>Filter</Text>
    <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
      <Image source={IMAGES.close} style={styles.closeIcon} />
    </TouchableOpacity>
  </View>
  <View style={styles.dateTimeRow}>
    <TouchableOpacity>
      <Input
        // iconSource={IMAGES.date}
        title={'Select Date'}
        placeholder="DD/MM/YYYY"
        value={formData.checkInDate}
        onChangeText={(text) => handleChange('checkInDate', text)}
        validation={'*'}
        width={widthPercentageToDP('32%')}
        marginHorizontal={24}
        onFocus={() => {
          setDatePickerVisible(true);
        }}
      />
      <DateInput
        title="Select Date"
        value={formData.checkInDate}
        // onChange={(date) => handleChange('checkInDate', date)}
        width={"100%"}
        marginHorizontal={15}
        // marginBottom={5}
        // error={errors.checkInDate}
        style={{
          borderColor: formData.checkInDate
            ? "defaultBorderColor"
            : "red",
        }}
      />
    </TouchableOpacity>
    <Text style={styles.modalTitle2}>To</Text>
    <TouchableOpacity>
      <DateInput
        // iconSource={IMAGES.date}
        title={"Select Date"}
        placeholder="DD/MM/YYYY"
        value={formData.checkInDate}
        onChangeText={(text) => handleChange("checkInDate", text)}
        width={"100%"}
        marginHorizontal={15}
      />
    </TouchableOpacity>
  </View>
  <View
    style={{ marginHorizontal: 24, marginTop: 24, marginBottom: 10 }}
  >
    <Text style={styles.modalTitle}>Filter</Text>
  </View>
  <FlatList
    bounces={false}
    data={options}
    renderItem={renderOption}
    keyExtractor={(item, index) => index.toString()}
    numColumns={3}
    contentContainerStyle={{ marginHorizontal: 24 }}
  />
</View>
<CustomButton onPress={toggleModal} title={"Apply"} marginTop={20} />
</Modal> */
}
