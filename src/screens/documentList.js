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
const DocumentList = () => {
  const [loading, setLoading] = useState(false);
  //   const options = ['Trip Documents', 'Expenses'];
  const [data, setData] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);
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
      name: "Driver'sLicense",
      icon: getIconForFileExtension(data.driverfrontside || ""),
      url: `${apiConstant.image}${data?.driverfrontside}`,
    },
    {
      title: "Driver's License Back",
      name: "Driver'sLicense",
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

  const DriverData = async () => {
    const DriverData = await getData("DriverData");
    setData(DriverData);
    // console.log("dataaaadataaaadataaaadataaaa", DriverData);
  };
  useEffect(() => {
    DriverData();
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
            <Text style={styles.documentText}>{item.name}</Text>
          </View>
          <View style={styles.documentActions}>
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
  },
  documentIcon: {
    height: 45,
    width: 45,
  },
  documentTextContainer: {
    justifyContent: "center",
    marginLeft: 10,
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
});
