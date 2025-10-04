import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  Alert,
  Platform,
  PermissionsAndroid,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import Header from "../componets/header";
import CustomButton from "../componets/button";
import { getData } from "../utils/storeData";
import apiConstant from "../api/apiConstant";
import FileViewer from "react-native-file-viewer";
import RNFS from "react-native-fs";
import Loader from "../componets/loder";
import Modal from "react-native-modal";
import { launchImageLibrary } from "react-native-image-picker";
import * as DocumentPicker from "@react-native-documents/picker";
// import DocumentPicker from "react-native-document-picker";
import api from "../api/apiCall";
import axios from "axios";


const DocumentList = () => {
  const [loading, setLoading] = useState(false);
  const [base, setBase] = useState("");
  //   const options = ['Trip Documents', 'Expenses'];
  const [data, setData] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);
  const [isModalVisible2, setModalVisible2] = useState(false);
  const [typeeee, setTypeeee] = useState("");
  const toggleModal2 = () => {
    setModalVisible2(!isModalVisible2);
  };
  const getIconForFileExtension = (fileName) => {
    if (typeof fileName !== "string") return IMAGES.doc; // Default icon if fileName is not a string or is undefined

    if (fileName.endsWith(".pdf")) return IMAGES.pdf;
    if (fileName.endsWith(".xls") || fileName.endsWith(".xlsx"))
      return IMAGES.xls;
    if (fileName.endsWith(".png")) return IMAGES.png;
    if (fileName.endsWith(".doc") || fileName.endsWith(".docx"))
      return IMAGES.doc;
    if (fileName.endsWith(".jpg")) return IMAGES.jpg;
    return IMAGES.doc;
  };
  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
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
  const openGallery = async () => {
    console.log('typeeee==', typeeee);

    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
    };

    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const uri = response.assets[0].uri;
        const baseimage = response.assets[0].base64;
        // console.log('response.assets[0].base64', baseimage);

        setBase(baseimage);
        // setSelectedFiles([{ uri, type: "image" }, ...selectedFiles]);
        toggleModal2(false);

        // Call a separate async function after image selection
        handleUpload(baseimage, response.assets[0].type);
      }
    });
  };
  const handleUpload = async (baseimage, type) => {
    setLoading(true)
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      ...(typeeee === "leaseagreement" && {
        leaseagreement: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "rulesandregulation" && {
        rulesandregulation: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "insurance" && {
        insurance: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "drugtest" && {
        drugtest: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "Driver'sLicense Front" && {
        driverfrontside: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "Driver'sLicense Back" && {
        driverbackside: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "DOTMedicalCard" && {
        dotmedical: `data:${type};base64,${baseimage}`,
      }),
      ...(typeeee === "SubstanceParticipation" && {
        substances: `data:${type};base64,${baseimage}`,
      }),

    };
    console.log("@@@@@@@@@@@@==");
    console.log("requestData", requestData);
    try {
      const res = await api.driverproofupload(requestData);
      if (res.data.success) {
        setLoading(false)
        DriverDataa();
        console.log("@@@@@@@@@@@@", res.data);
        // navigation.navigate("Expense");
      } else {
        setLoading(false)
        Alert.alert(res.data.message);
      }
      console.log("ptut");
    } catch (err) {
      setLoading(false)
      console.log("error", err);
    }
  };
  // const handleDocumentSelection = async () => {
  //   console.log('typeeee==', typeeee);
  //   try {
  //     const result = await DocumentPicker.pick({
  //       type: [DocumentPicker.types.allFiles],
  //     });

  //     if (result && result.length > 0) {
  //       const uri = result[0].uri;
  //       const fileType = result[0].type;
  //       console.log("Selected file:", result[0]);

  //       let base64Data = null;

  //       // Check if the file is an image and convert it to base64
  //       if (fileType.startsWith("image/")) {
  //         // Read the image file and convert it to base64
  //         base64Data = await RNFS.readFile(uri, "base64");
  //         // console.log("Base64 encoded image:", base64Data);
  //         setBase(base64Data);
  //         handleUpload(base64Data, result[0].type);
  //         // setSelectedFiles([
  //         //   { uri, type: "image", base64: base64Data },
  //         //   ...selectedFiles,
  //         // ]);
  //       } else {
  //         // For non-image documents, don't convert to base64
  //         // setSelectedFiles([{ uri, type: "document" }, ...selectedFiles]);
  //         base64Data = await RNFS.readFile(uri, "base64");
  //         // console.log("Base64 encoded image:", base64Data);
  //         setBase(base64Data);
  //         handleUpload(base64Data, result[0].type);
  //       }

  //       toggleModal2(false);
  //     }
  //   } catch (err) {
  //     if (DocumentPicker.isCancel(err)) {
  //       // User canceled the picker
  //     } else {
  //       console.error("Error selecting document:", err);
  //     }
  //   }
  // };
 
 const handleDocumentSelection = async () => {
  console.log('typeeee==', typeeee);
  try {
    const result = await DocumentPicker.pick({
      type: [DocumentPicker.types.allFiles],
    });

    if (result && result.length > 0) {
      const uri = result[0].uri;
      const fileType = result[0].type;
      console.log("Selected file:", result[0]);

      let base64Data = await RNFS.readFile(uri, "base64");

      setBase(base64Data);
      handleUpload(base64Data, fileType);

      toggleModal2(false);
    }
  } catch (err) {
    if (DocumentPicker.isCancel(err)) {
      // user cancelled
    } else {
      console.error("Error selecting document:", err);
    }
  }
};

 
  const handleDownloadFile = async (url, no) => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert("Permission Denied", "Cannot download file without permission");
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
        if (!no) {

          Alert.alert("Success", "File downloaded successfully!");
        }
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
  const tripDocuments = [
    {
      title: "Lease Agreement",
      name: "leaseagreement",
      icon: getIconForFileExtension(data.leaseagreement || ""),
      url: `${apiConstant.image}${data?.leaseagreement}`,
    },
    {
      title: "Rules and Regulation",
      name: "rulesandregulation",
      icon: getIconForFileExtension(data.rulesandregulation || ""),
      url: `${apiConstant.image}${data?.rulesandregulation}`,
    },
    {
      title: "Insurance",
      name: "insurance",
      icon: getIconForFileExtension(data.insurance || ""),
      url: `${apiConstant.image}${data?.insurance}`,
    },
    {
      title: "Drug Test",
      name: "drugtest",
      icon: getIconForFileExtension(data.drugtest || ""),
      url: `${apiConstant.image}${data?.drugtest}`,
    },
    {
      title: "Driver's License Front",
      name: "Driver'sLicense Front",
      icon: getIconForFileExtension(data.driverfrontside || ""),
      url: `${apiConstant.image}${data?.driverfrontside}`,
    },
    {
      title: "Driver's License Back",
      name: "Driver'sLicense Back",
      icon: getIconForFileExtension(data.driverbackside || ""),
      url: `${apiConstant.image}${data?.driverbackside}`,
    },
    {
      title: "DOT Medical Card",
      name: "DOTMedicalCard",
      icon: getIconForFileExtension(data.dotmedical || ""),
      url: `${apiConstant.image}${data?.dotmedical}`,
    },
    {
      title: "Substance Participation",
      name: "SubstanceParticipation",
      icon: getIconForFileExtension(data.substances || ""),
      url: `${apiConstant.image}${data?.substances}`,
    },
  ];
  const DriverDataa = async () => {
    // const DriverData = await getData("DriverData");
    // setData(DriverData);

    // console.log("dataaaadataaaadataaaadataaaa", DriverData);


    // console.log('====44');
    const DriverData = await getData("DriverData");
    // console.log('====', DriverData);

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
          setData(res.data.driver);
        } else {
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
    DriverDataa();
  }, []);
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
    console.log("urllll///.......", url);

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
            console.log("File opened successfully");
            setLoading(false);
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
        Alert.alert('Oops...!', 'somthing went wrong');
      }
    } catch (error) {
      setLoading(false);
      console.error("File download error:", error);
      Alert.alert('Oops...!', 'somthing went wrong');
    }
  };
  const renderDocument = ({ item }) => (
    <View>
      {item.title && (
        <Text style={styles.titleText}>
          {item.title}
          <Text style={{ color: Colors.red, fontFamily: Medium }}>*</Text>
        </Text>
      )}
      <View style={styles.documentContainer}>
        <View style={styles.documentRow}>
          <Image style={styles.documentIcon} source={item.icon} />
          <View style={styles.documentTextContainer}>
            <Text numberOfLines={1} style={[styles.documentText, {}]}>{item.name}</Text>
          </View>
          <View style={styles.documentActions}>
            <TouchableOpacity
              onPress={() => { setTypeeee(item.name); toggleModal2() }}
              style={styles.documentAction}
            >
              <Image
                style={styles.documentActionIcon}
                // tintColor={Colors.black}
                source={IMAGES.pin}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleFileOpen(item.url)}
              style={styles.documentAction}
            >
              <Image
                style={styles.documentActionIcon}
                tintColor={Colors.black}
                source={IMAGES.eye}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDownloadFile(item.url)}
              style={[styles.documentAction, styles.documentDownload]}
            >
              <Image
                style={styles.documentActionIcon}
                tintColor={Colors.white}
                source={IMAGES.download}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
  const handleDownloadAllFiles = async () => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert("Permission Denied", "Cannot download files without permission");
      return;
    }
    setLoading(true);
    try {
      for (const doc of tripDocuments) {
        if (doc.url) {
          await handleDownloadFile(doc.url, "no"); // Download each file
        }
      }
      // Only show the alert once after all downloads are complete
      Alert.alert("Success", "All documents downloaded successfully!");
    } catch (error) {
      Alert.alert("Error", "Something went wrong while downloading.");
      console.error("File download error:", error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Documents"} />
      {loading && <Loader />}
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ marginHorizontal: 24, paddingBottom: 10 }}
        data={tripDocuments}
        renderItem={renderDocument}
        keyExtractor={(item, index) => index.toString()}
      // ListFooterComponent={() => {
      //   return (

      //   )
      // }}
      />
      <Modal
        isVisible={isModalVisible2}
        onBackdropPress={toggleModal2}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>More Option</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal2}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalDivider}>
            <View style={styles.modalContent2}>
              <TouchableOpacity
                style={styles.row}
                onPress={handleDocumentSelection}
              >
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.document}
                />
                <Text style={styles.modalAction2}>Document</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.modalContent2}>
            <TouchableOpacity style={styles.row} onPress={openGallery}>
              <Image style={styles.icon} source={IMAGES.gallary} />
              <Text style={styles.modalAction2}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <View style={{ position: "relative", bottom: 5, marginHorizontal: 24 }}>
        <TouchableOpacity
          onPress={handleDownloadAllFiles}
          style={{
            height: 45,
            backgroundColor: Colors.primary,
            borderRadius: 7,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            marginTop: 24,
            overflow: "hidden",
          }}
        >
          <Text
            style={{
              color: Colors.white,
              fontFamily: SemiBold,
              fontSize: 15,
              right: 20,
            }}
          >
            All Documents Download
          </Text>
          <View
            style={{
              height: 51,
              paddingHorizontal: 13,
              position: "absolute",
              right: 0,
              backgroundColor: "#00569C",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              style={{ height: 25, width: 25 }}
              tintColor={Colors.white}
              source={IMAGES.download}
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DocumentList;

const styles = StyleSheet.create({
  optionsContainer: {
    flexDirection: "row",
    marginTop: 24,
  },
  option: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    marginLeft: 24,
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
  documentListContainer: {
    marginHorizontal: 24,
    flex: 1,
    backgroundColor: "red",
  },
  documentContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    height: 62,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: "center",
    paddingLeft: 5,
  },
  documentRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  documentIcon: {
    height: 45,
    width: 45,
  },
  documentTextContainer: {
    // justifyContent: "center",
    // marginLeft: 10,
    width: '45%',
    // backgroundColor:'pink'
  },
  documentText: {
    fontSize: 14,
    fontFamily: Regular,
    color: Colors.black,
  },
  documentActions: {
    position: "absolute",
    right: 0,
    flexDirection: "row",
    marginTop: 7,
  },
  documentAction: {
    height: 30,
    width: 30,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: Colors.border,
    justifyContent: "center",
    marginRight: 10,
  },
  documentDownload: {
    backgroundColor: Colors.primary,
  },
  documentActionIcon: {
    height: 16,
    width: 16,
    alignSelf: "center",
  },
  titleText: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 20,
  },
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 35,
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  closeButton: {
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -8,
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
  modalDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalContent2: {
    marginLeft: "35%",
  },
  modalAction2: {
    fontSize: 13,
    color: Colors.black,
    fontFamily: Regular,
    paddingLeft: 10,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  icon: {
    height: 22,
    width: 22,
    marginTop: 10,
  },
});
