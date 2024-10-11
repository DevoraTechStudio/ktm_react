import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import { getData } from "../utils/storeData";
import api from "../api/apiCall";
import RNFS from "react-native-fs";
import FileViewer from 'react-native-file-viewer';
import apiConstant from "../api/apiConstant";
import Loader from "./loder";
const Documentss = ({ title, typee, data, dataaaaa }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [indexToDelete, setIndexToDelete] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);
  const [delete_id, setDeletee_id] = useState("");
  const [url, seturl] = useState("");
  const [base, setBase] = useState("");
  const [loading, setLoading] = useState(false);
  // const handleDelete = async () => {
  //   if (indexToDelete !== null) {
  //     const DriverData = await getData("DriverData");

  //     const requestData = {
  //       driverid: DriverData._id,
  //       token: DriverData.verifytoken,
  //       tripid: dataaaaa._id,
  //       docid: data._id,
  //       doctype:
  //         typee === "tenderimg"
  //           ? "tenderimg"
  //           : typee === "deliveryproof"
  //             ? "deliveryproof"
  //             : typee === "lumperfee"
  //               ? "lumperfee"
  //               : typee === "extradoc"
  //                 ? "extradoc"
  //                 : typee === "expenseimg"
  //                   ? "expenseimg"
  //                   : "",
  //     };
  //     try {
  //       const res = await api.deliverydocumentdelet(requestData);
  //       console.log("requestData", requestData);
  //       console.log("@@@@@@@@@@@@", res.data);

  //       if (res.data.success) {
  //         // navigation.navigate("Expense");
  //       } else {
  //         Alert.alert(res.data.message);
  //       }
  //     } catch (err) {
  //       console.log("error", err);
  //     }
  //     setSelectedFiles((prevItems) =>
  //       prevItems.filter((_, itemIndex) => itemIndex !== indexToDelete)
  //     );
  //     setIndexToDelete(null);
  //     toggleModal();
  //   }
  // };
  const handleDelete = async () => {
    if (indexToDelete !== null) {
      const DriverData = await getData("DriverData");
      const fileToDelete = selectedFiles[indexToDelete];
      const docid = fileToDelete._id;
      console.log('dociddocid', docid);
      // Remove the deleted file from selectedFiles
      setSelectedFiles((prevItems) =>
        prevItems.filter((_, itemIndex) => itemIndex !== indexToDelete)
      );
      setIndexToDelete(null);
      toggleModal();
      const requestData = {
        driverid: DriverData._id,
        token: DriverData.verifytoken,
        tripid: dataaaaa._id,
        docid: docid, // Use the correct _id here
        doctype:
          typee === "tenderimg"
            ? "tender"
            : typee === "deliveryproof"
              ? "deliveryproof"
              : typee === "lumperfee"
                ? "lumperfee"
                : typee === "extradoc"
                  ? "extradoc"
                  : typee === "expenseimg"
                    ? "tripexpenses"
                    : "",
      };
      console.log("requestData", requestData);
      try {
        const res = await api.deliverydocumentdelet(requestData);
        // console.log("requestData", requestData);
        console.log("@@@@@@@@@@@@", res.data);

        if (res.data.success) {
          // Optionally, show a success message or perform additional actions
        } else {
          Alert.alert(res.data.message);
        }
      } catch (err) {
        console.log("error", err);
      }


    }
  };
  useEffect(() => {
    if (data && data.length > 0) {
      const initialData = data.map((item) => {
        const fileUri = typee === "lumperfee"
          ? item.lumperfee
          : typee === "tenderimg"
            ? item.tenderimg
            : typee === "deliveryproof"
              ? item.deliveryproof
              : typee === "extradoc"
                ? item.extradoc
                : typee === "expenseimg"
                  ? item.expenseimg
                  : "";
        // Determine the file type based on its extension
        const fileType = fileUri?.endsWith(".pdf") ? "document" : "image";
        return {
          uri: fileUri,
          type: fileType,
          _id: item._id
        };
      });
      setSelectedFiles(initialData);
    }
  }, [data, typee]);
  const toggleModal = () => {
    // console.log('data._id', data);
    setModalVisible(!isModalVisible);
  };
  const toggleModal2 = () => {
    console.log('data._id', data);

    setModalVisible2(!isModalVisible2);
  };
  const openGallery = async () => {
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
        setSelectedFiles([{ uri, type: "image" }, ...selectedFiles]);
        toggleModal2(false);

        // Call a separate async function after image selection
        handleExpense(baseimage, response.assets[0].type);
      }
    });
  };
  const handleExpense = async (baseimage, type) => {
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: dataaaaa._id,
      ...(typee === "tenderimg" && {
        tenderimg: `data:${type};base64,${baseimage}`,
      }),
      ...(typee === "deliveryproof" && {
        deliveryproof: `data:${type};base64,${baseimage}`,
      }),
      ...(typee === "lumperfee" && {
        lumperfee: `data:${type};base64,${baseimage}`,
      }),
      ...(typee === "extradoc" && {
        extradoc: `data:${type};base64,${baseimage}`,
      }),
      ...(typee === "expenseimg" && {
        expenseimg: `data:${type};base64,${baseimage}`,
      }),
    };
    try {
      const res = await api.deliverydocument(requestData);
      console.log("requestData", requestData);
      console.log("@@@@@@@@@@@@", res.data);

      if (res.data.success) {
        // navigation.navigate("Expense");
      } else {
        Alert.alert(res.data.message);
      }
      console.log("requestData", requestData);
    } catch (err) {
      console.log("error", err);
    }
  };
  const handleDocumentSelection = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      if (result && result.length > 0) {
        const uri = result[0].uri;
        const fileType = result[0].type;
        console.log("Selected file:", result[0]);

        let base64Data = null;

        // Check if the file is an image and convert it to base64
        if (fileType.startsWith("image/")) {
          // Read the image file and convert it to base64
          base64Data = await RNFS.readFile(uri, "base64");
          // console.log("Base64 encoded image:", base64Data);
          setBase(base64Data);
          handleExpense(base64Data, result[0].type);
          setSelectedFiles([
            { uri, type: "image", base64: base64Data },
            ...selectedFiles,
          ]);
        } else {
          // For non-image documents, don't convert to base64
          setSelectedFiles([{ uri, type: "document" }, ...selectedFiles]);
          base64Data = await RNFS.readFile(uri, "base64");
          // console.log("Base64 encoded image:", base64Data);
          setBase(base64Data);
          handleExpense(base64Data, result[0].type);
        }

        toggleModal2(false);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // User canceled the picker
      } else {
        console.error("Error selecting document:", err);
      }
    }
  };
  // const handleDocumentSelection = async () => {
  //   try {
  //     const result = await DocumentPicker.pick({
  //       type: [DocumentPicker.types.allFiles],
  //     });
  //     if (result && result.length > 0) {
  //       const uri = result[0].uri;
  //       const fileType = result[0].type;
  //       console.log("result[0]", result[0]);

  //       if (fileType.startsWith("image/")) {
  //         setSelectedFiles([{ uri, type: "image" }, ...selectedFiles]);
  //       } else {
  //         setSelectedFiles([{ uri, type: "document" }, ...selectedFiles]);
  //       }
  //       toggleModal2(false);
  //     }
  //   } catch (err) {
  //     if (DocumentPicker.isCancel(err)) {
  //     } else {
  //       console.error(err);
  //     }
  //   }
  // };
  const ImagesView = ({ index, item }) => (
    <View key={index} style={styles.itemContainer}>
      {item?.type === "image" ? (
        <>
          <Image style={styles.image} source={{ uri: item.uri ? `${apiConstant.image}${item.uri}` : `${apiConstant.image}${item.uri}` }} />
          {/* {console.log(`${apiConstant.image}${item.uri}`)} */}
          {/* <Text> {`${apiConstant.image}${item.uri}`} </Text> */}
        </>
        // <Image style={styles.image} source={{ uri: item.uri }} />
      ) : (
        <View style={styles.documentContainer}>
          <Image source={IMAGES.doc} style={styles.documentIcon} />
          <Text style={styles.documentText}>Document</Text>

        </View>
      )}
      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => {
          setDeletee_id(item?._id);
          setIndexToDelete(index);
          toggleModal();
          console.log('urlllll', `${apiConstant.image}${item.uri}`);
          seturl(`${apiConstant.image}${item.uri}`)
        }}
      >
        <Image
          source={IMAGES.dots}
          style={styles.optionIcon}
          tintColor={Colors.white}
        />
      </TouchableOpacity>
    </View>
  );
  const Handexpence = async () => {
    // setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: dataaaaa._id,
      ...(typee == "tenderimg" && {
        tenderimg: `data:image/png;base64,${base}`,
      }),
      ...(typee == "deliveryproof" && {
        deliveryproof: `data:image/png;base64,${base}`,
      }),
      ...(typee == "lumperfee" && {
        lumperfee: `data:image/png;base64,${base}`,
      }),
      ...(typee == "extradoc" && { extradoc: `data:image/png;base64,${base}` }),
    };
    try {
      // setLoding(false);
      const res = await api.deliverydocument(requestData);
      console.log("requestData", requestData);
      console.log("@@@@@@@@@@@@", res.data);
      if (res.data.success) {
        // navigation.navigate("Expense");
      } else {
        // setLoding(false);
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      // setLoding(false);
    }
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
  const handleDownloadFile = async (url) => {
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

  return (
    <>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={{}}>
          {loading && <Loader backgroundColor={'transparent'} />}
          <Text style={styles.titleText}>{title}</Text>
          <ScrollView bounces={false} horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              onPress={toggleModal2}
              style={styles.addContainer}
            >
              <Image style={styles.addIcon} source={IMAGES.image2} />
            </TouchableOpacity>
            <ScrollView bounces={false} horizontal showsHorizontalScrollIndicator={false}>
              {selectedFiles.map((item, index) => {
                // console.log('itemitem', item);

                return (
                  <>
                    {/* <Text>{item?._id && item?._id}</Text> */}
                    <ImagesView key={index} index={index} item={item} />
                  </>
                )
              })}
              {/* {selectedFiles.slice(0, 2).map((item, index) => (
                <ImagesView key={index} index={index} item={item} />
              ))} */}
            </ScrollView>
          </ScrollView>
        </View>
      </ScrollView>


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

      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.modalTitle}>More Option</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity
                onPress={() => {

                  handleFileOpen(url);
                  console.log('jgjg');
                  setModalVisible(false);
                  //  setImageShow(IMAGES.licence);
                }}
                style={styles.row}
              >
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.eye}
                />
                <Text style={styles.modalAction2}>View</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity
                onPress={() => {

                  handleDownloadFile(url);
                  setModalVisible(false);
                  //  setImageShow(IMAGES.licence);
                }}

                style={styles.row}>
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.download2}
                />

                <Text style={styles.modalAction2}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.modalContent2}>
            <TouchableOpacity style={styles.row} onPress={handleDelete}>
              <Image style={styles.icon} source={IMAGES.deleted} />
              <Text style={styles.modalAction2}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default Documentss;

const styles = StyleSheet.create({
  addContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    height: 90,
    width: 90,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.litegray,
    marginLeft: 24,
  },
  addIcon: {
    height: 24,
    width: 24,
  },
  itemContainer: {
    marginLeft: 24,
    height: 90,
    width: 90,
    borderRadius: 7,
    overflow: "hidden",
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "center",
    backgroundColor: Colors.litegray,
  },
  image: {
    height: "100%",
    width: "100%",
  },
  //   documentContainer: {
  //     justifyContent: "center",
  //     alignItems: "center",
  //   },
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
    marginTop: 20,
  },
  optionButton: {
    position: "absolute",
    top: 5,
    right: 5,
    height: 20,
    width: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary,
    borderRadius: 7,
    zIndex: 1,
  },
  optionIcon: {
    height: 16,
    width: 16,
  },
  titleText: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 15,
    paddingHorizontal: 24,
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
