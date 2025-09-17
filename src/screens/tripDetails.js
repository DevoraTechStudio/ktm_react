import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Alert,
  Platform,
  PermissionsAndroid,
} from "react-native";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { Bold, Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import { blue } from "react-native-reanimated/lib/typescript/Colors";
import { widthPercentageToDP } from "react-native-responsive-screen";
import { getData } from "../utils/storeData";
import RNFS from "react-native-fs";
import Modal from "react-native-modal";
import apiConstant from "../api/apiConstant";
import ImageViewer from "react-native-image-zoom-viewer";
import FileViewer from "react-native-file-viewer";
import Loader from "../componets/loder";

const TripDetails = ({ navigation, route }) => {
  const [modalVisible1, setModalVisible1] = useState(false);
  const [selectdata, setSelectData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { item } = route.params;
  const { header } = route.params;
  console.log("item123", item);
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
        Alert.alert("Download Failed", "Failed to download the file");
      }
    } catch (error) {
      setLoading(false);
      console.error("File download error:", error);
      Alert.alert("Error", "Failed to download the file");
    }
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
  const deliveries = [
    {
      id: "1",
      name: item?.clientname.clientname,
      tripId: "#" + item?.uniquetripid,
      locations: item?.stops,
      // locations: [item.stops[0].stopadress, item.stops[1].stopadress,item?.stops[2]?.stopadress],
      invoiceNo: item?.truckinfo?.truckmake,
      invoiceSubmitted: item?.trailerinfo?.trailermake,
      trailertype: item?.temperature ? "refrigerator" : "non-refrigerator",
      drivername: item?.drivername.firstname + item?.drivername.lastname,
      tenderconfirmation: IMAGES.eye,
      tenderDownload: IMAGES.download,
      tripStartDate: item?.tripstartdate,
      tripEndDate: item?.tripenddate,
      tenderimg: item?.tenderimg,
      tripstatus: item?.tripstatus,
      route:
        item?.tripstatus == 0
          ? "Pending"
          : item?.tripstatus == 1
          ? "En Route"
          : item?.tripstatus == 2
          ? "Deliverd"
          : "",
    },
  ];
  const toggleModal = () => {
    setModalVisible1(!modalVisible1);
  };
  const renderDelivery = ({ item, index }) => (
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
            item.id === deliveries[deliveries.length - 1].id ? 20 : 0,
        }}
      >
        <View
          style={{
            borderBottomWidth: 1,
            paddingHorizontal: 20,
            borderColor: Colors.border,
            paddingBottom: 10,
            backgroundColor: Colors.litegray,
            paddingTop: 15,
          }}
        >
          {/* <TouchableOpacity onPress={() => navigation.navigate("Order")}> */}
          <TouchableOpacity>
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
                {item.name}
              </Text>
              <View
                style={{
                  height: 34,
                  width: 87,
                  justifyContent: "center",
                  backgroundColor:
                    item.tripstatus == 0
                      ? "#0000ff1a"
                      : item.tripstatus == 1
                      ? "#e7772c1a"
                      : "#2ab3001a",
                  borderRadius: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: Regular,
                    color:
                      item.tripstatus == 0
                        ? "#0000ff"
                        : item.tripstatus == 1
                        ? "#e7772c"
                        : "#2ab300",
                    alignSelf: "center",
                  }}
                >
                  {item.route}
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.primary,
                // top: -9,
              }}
            >
              {item.tripId}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <View>
                <FlatList
                  data={item.locations}
                  renderItem={({ item: dataaa, index: ind }) => {
                    let statusMessage = "";
  
                    if (dataaa?.status == 1) {
                      statusMessage = "(Completed)";
                    }
                  
                    if (dataaa?.cancle == 1) {
                      statusMessage = "(Cancelled)";
                    }
                    return (
                      <View style={styles.lcontainer}>
                        <Image
                          tintColor={
                            dataaa.stoptype == "delivery"
                              ? Colors.green
                              : Colors.primary
                          }
                          source={IMAGES.round}
                          style={{ height: 20, width: 20 }}
                        />
                        <Text style={styles.littletext}>
                          {dataaa.stopadress}
                          {"  "}
                          <Text
                            style={[
                              styles.littletext,
                              { color: Colors.primary },
                            ]}
                          >
                            {statusMessage}
                          </Text>
                        </Text>
                      </View>
                    );
                  }}
                  ItemSeparatorComponent={() => {
                    return (
                      <View>
                        <Image
                          style={{
                            height: 22,
                            width: 15,
                            left: 2.5,
                            top: 5,
                          }}
                          tintColor={Colors.black}
                          source={IMAGES.arrow}
                        />
                      </View>
                    );
                  }}
                />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>Truck Info</Text>
            <Text style={styles.txt}>
              {item.invoiceNo ? item.invoiceNo : "--    "}
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Trailer Info</Text>
            <Text style={styles.txt}>
              {item.invoiceSubmitted ? item.invoiceSubmitted : "--    "}
            </Text>
          </View>
          {/* <View style={styles.view}>
            <Text style={styles.txt1}>Trailer Type</Text>
            <Text style={styles.txt}>{item.trailertype ? item.trailertype : '--    '}</Text>
          </View> */}
          <View style={styles.view}>
            <Text style={styles.txt1}>Driver Name</Text>
            <Text style={styles.txt}>
              {item?.drivername ? item?.drivername : "--    "}
            </Text>
          </View>
          <View style={[styles.view, {}]}>
            <Text style={styles.txt1}>Tender Confirmation</Text>
            <TouchableOpacity
              disabled={item?.tenderimg.length <= 0 && true}
              onPress={() => {
                // console.log('item.tenderimg',item);

                setSelectData(item?.tenderimg);
                setModalVisible1(true);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 38,
                marginTop: -10,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.black}
                source={item?.tenderconfirmation}
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={item?.tenderimg.length <= 0 && true}
              onPress={() => {
                const tenderImages = item.tenderimg.map(
                  (img) => `${apiConstant.image}${img.tenderimg}`
                );

                handleDownloadFiles(tenderImages);
              }}
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor:
                  item.tenderimg.length <= 0 ? Colors.gray : Colors.primary,
                marginTop: -10,
              }}
            >
              <Image
                style={{ height: 17, width: 17, alignSelf: "center" }}
                tintColor={Colors.white}
                source={item.tenderDownload}
              />
            </TouchableOpacity>
          </View>
          {/* <View style={styles.view}>
          <Text style={styles.txt1}>Driver Name</Text>
          <Text style={styles.txt}>{item.drivername}</Text>
        </View> */}
          <View style={styles.view}>
            <Text style={styles.txt1}>Trip Start Date</Text>
            <Text style={styles.txt}>{item.tripStartDate}</Text>
          </View>
          <View style={[styles.view, { borderBottomWidth: 0 }]}>
            <Text style={styles.txt1}>Trip End Date</Text>
            <Text style={styles.txt}>{item.tripEndDate}</Text>
          </View>
        </View>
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
                        handleFileOpen(`${apiConstant.image}${item.tenderimg}`)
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
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      {!header && <Header back title={"Trip Details"} />}
      {loading && <Loader />}
      <FlatList
        showsVerticalScrollIndicator={false}
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

export default TripDetails;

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
    marginTop: 18,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 12,
    alignItems: "center",
  },
  lcontainer: {
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
  },
  littletext: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    paddingLeft: 10,
    width: widthPercentageToDP(72),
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
});
