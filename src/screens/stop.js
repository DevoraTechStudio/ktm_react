import React, { useState } from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, Pressable, Platform, PermissionsAndroid } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Bold, Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import DatePicker from 'react-native-date-picker';
import ImageViewer from 'react-native-image-zoom-viewer';
import apiConstant from '../api/apiConstant';
import RNFS from 'react-native-fs';
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import FileViewer from 'react-native-file-viewer';
import Loader from '../componets/loder';
import Modal from "react-native-modal";

const deliveries = [
  {
    id: '1',
    name: 'Client Name',
    tripId: 'Mathilde Langevin',
    // locations: [
    //   '8HF8+78C, Jyamrukkot 33200, Nepal',
    //   '8GFV+6C, Beni 33200, Nepal',
    // ],
    invoiceNo: 'Little Grouse Mountain, Victor,CO 80860, United States',
    invoiceSubmitted: 'No',
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    // lumperFees: 'Approve',
    // lumperFeesProof: IMAGES.eye,
    route: 'Edit',
    appointmentTime: '12/02/2015',
    checkinDate: '12/02/2015 at 14:00',
    checkoutDate: '12/02/2015 at 14:30',
  }
];

const Stop = ({ navigation, route }) => {
  const { itemData } = route.params;
  console.log('itemDataitemData=======', itemData.stops);

  const options = ['Booked', 'Ready', 'En Route', 'On Hold', 'Delivered', 'Invoiced', 'Paid', 'Cancelled'];
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const [imagee, setImagee] = React.useState([(url = "")]);
  const [visible, setVisible] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [modalVisible3, setModalVisible3] = useState(false);
  const [selectdata, setSelectData] = useState([]);

  const getMimeType = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    const mimeTypes = {
      'pdf': 'application/pdf',
      'png': 'image/png',
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'doc': 'application/msword',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'xls': 'application/vnd.ms-excel',
      'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      // Add more file types as needed
    };

    return mimeTypes[extension] || 'application/octet-stream';  // Default MIME type
  };
  const handleFileOpen = async (url) => {
    setLoading(true);
    const fileName = url.split('/').pop();  // Extract the file name from the URL
    const localFilePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;  // Path to save the file locally
    const mimeType = getMimeType(fileName);  // Get the MIME type based on the file extension

    try {
      // Download the file
      const downloadResult = await RNFS.downloadFile({
        fromUrl: url,
        toFile: localFilePath,
      }).promise;

      // Check if the download was successful
      if (downloadResult.statusCode === 200) {
        console.log('File downloaded successfully:', localFilePath);

        // Open the file using FileViewer with the correct MIME type
        FileViewer.open(localFilePath, { showOpenWithDialog: true, type: mimeType })
          .then(() => {
            setLoading(false);
            console.log('File opened successfully');
          })
          .catch((error) => {
            setLoading(false);
            console.error('Error opening file:', error);
            Alert.alert('Error', 'No app found to open this file. Make sure an appropriate app is installed.');
          });
      } else {
        setLoading(false);
        Alert.alert('Oops...!', 'somthing went wrong');
      }
    } catch (error) {
      setLoading(false);
      console.error('File download error:', error);
      Alert.alert('Oops...!', 'somthing went wrong');
    }
  };

  const addLeadingZero = (num) => (num < 10 ? `0${num}` : num);
  const Timeformate = (date123) => {
    const date = new Date(date123);
    const year = date.getUTCFullYear();
    const month = addLeadingZero(date.getUTCMonth() + 1); // Months are 0-based
    const day = addLeadingZero(date.getUTCDate());
    const hours = addLeadingZero(date.getUTCHours());
    const minutes = addLeadingZero(date.getUTCMinutes());
    const seconds = addLeadingZero(date.getUTCSeconds());

    // Custom format
    const fullDateTime = `${year}-${month}-${day} ${hours}:${minutes}`; // "2024-11-21 05:38:30"
    return fullDateTime;
  }
  // 12-hour format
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
  const renderDelivery = ({ item, index }) => {

    return (
      <>
        <View style={{ marginTop: 21, flexDirection: 'row', marginHorizontal: 24 }}>
          <Image style={{ height: 24, width: 24 }} source={IMAGES.flag} />
          <Text style={{ fontFamily: Medium, fontSize: 15, color: Colors.black, paddingLeft: 15 }}>{item.stoptype}-{index + 1}</Text>
        </View>
        <View
          style={{
            marginHorizontal: 24,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 7,
            paddingBottom: 15,
            marginTop: 10,
            overflow: 'hidden',
            marginBottom: item.id === itemData.stops[itemData.stops.length - 1].id ? 20 : 0
          }}
        >

          <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: '#FAFBFE', paddingTop: 15 }}>
            <TouchableOpacity disabled>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}>
                  {item.customername}
                </Text>
                {/* <View style={{ height: 34, width: 87, justifyContent: 'center', backgroundColor: item.route === 'Edit' ? '#0162B1' : '#E1EFE5', borderRadius: 5 }}>
              <Text style={{ fontSize: 15, fontFamily: SemiBold, color: item.route === 'Edit' ? '#FFFFFF' : '#008000', alignSelf: 'center' }}>
                {item.route}
              </Text>
            </View> */}
              </View>
              <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.primary }}>
                {item.city}
              </Text>
              <View style={{ flexDirection: 'row' }}>
                {/* <View> */}
                {/* {item.locations.map((location, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: index === 0 ? 9 : 20 }}>
                  <Image tintColor={index === 0 ? Colors.roundblue : Colors.locationround} source={IMAGES.round} style={{ height: 20, width: 20 }} />
                  <Text style={{ fontSize: 13, fontFamily: Medium, color: Colors.black, paddingLeft: 10 }}>
                    {location}
                  </Text>
                </View>
              ))} */}
                {/* </View> */}
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ paddingHorizontal: 20 }}>
            <View style={styles.view}>
              <Text style={styles.txt1}>Address</Text>
              <Text style={[styles.txt, { width: 165 }]}>{item.stopadress}</Text>
            </View>
            <View style={styles.view}>
              <Text style={styles.txt1}>Trailer Open Photo</Text>
              <TouchableOpacity
                disabled={item?.traileropenphoto.length==0 && true}
                onPress={() => {
                  setSelectData(item.traileropenphoto);
                  setModalVisible1(true);
                }}
                // onPress={() => {
                //   handleFileOpen(`${apiConstant.image}${item.traileropenphoto}`)
                //   // setImagee([{ url: `${apiConstant.image}${item?.leaseagreement}` }])
                //   // setVisible(true);
                // }} 

                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={item?.traileropenphoto.length==0 ? Colors.gray : Colors.black} source={IMAGES.eye} />
              </TouchableOpacity>
              <TouchableOpacity
               onPress={() => {
                console.log("item.tenderimg", item.tenderimg);

                const tenderImages = item.traileropenphoto.map(
                  (img) => `${apiConstant.image}${img}`
                );
                console.log("tenderImagestenderImages", tenderImages);

                handleDownloadFiles(tenderImages);
                // downloadFile(item.tenderimg)
              }}
                // onPress={() => {
                //   handleDownloadFile(`${apiConstant.image}${item.traileropenphoto}`)
                // }}
                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: item?.traileropenphoto.length==0 ? Colors.gray : Colors.primary }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={IMAGES.download} />
              </TouchableOpacity>
            </View>
            <View style={styles.view}>
              <Text style={styles.txt1}>Bill of Landing Photo</Text>
              <TouchableOpacity
                disabled={item?.billandingphoto==0 && true}
                onPress={() => {
                  setSelectData(item.billandingphoto);
                  setModalVisible2(true);
                }}
                // onPress={() => {
                //   handleFileOpen(`${apiConstant.image}${item.billandingphoto}`)
                //   // setImagee([{ url: `${apiConstant.image}${item?.billandingphoto}` }])
                //   // setVisible(true);
                // }} 
                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={item?.billandingphoto==0? Colors.gray : Colors.black} source={IMAGES.eye} />
              </TouchableOpacity>
              <TouchableOpacity
               onPress={() => {
                console.log("item.tenderimg", item.billandingphoto);

                const tenderImages = item.billandingphoto.map(
                  (img) => `${apiConstant.image}${img}`
                );
                console.log("tenderImagestenderImages", tenderImages);

                handleDownloadFiles(tenderImages);
                // downloadFile(item.tenderimg)
              }}
                // onPress={() => {
                //   handleDownloadFile(`${apiConstant.image}${item.billandingphoto}`)
                // }}
                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: item?.billandingphoto==0 ? Colors.gray : Colors.primary }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={IMAGES.download} />
              </TouchableOpacity>
            </View>
            <View style={styles.view}>
              <Text style={styles.txt1}>Lumper Fee</Text>
              <TouchableOpacity
                disabled={item?.lumperfeephoto==0 && true}
                onPress={() => {
                  setSelectData(item.lumperfeephoto);
                  setModalVisible3(true);
                }}
                // onPress={() => {
                //   handleFileOpen(`${apiConstant.image}${item.lumperfeephoto}`)
                //   // setImagee([{ url: `${apiConstant.image}${item?.lumperfeedes}` }])
                //   // setVisible(true);
                // }} 
                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={item?.lumperfeephoto==0  ? Colors.gray : Colors.black} source={IMAGES.eye} />
              </TouchableOpacity>
              <TouchableOpacity
               onPress={() => {
                console.log("item.tenderimg", item.lumperfeephoto);

                const tenderImages = item.lumperfeephoto.map(
                  (img) => `${apiConstant.image}${img}`
                );
                console.log("tenderImagestenderImages", tenderImages);

                handleDownloadFiles(tenderImages);
                // downloadFile(item.tenderimg)
              }}
                // onPress={() => {
                //   handleDownloadFile(`${apiConstant.image}${item.lumperfeephoto}`)
                // }}
                style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: item?.lumperfeephoto==0 ? Colors.gray : Colors.primary }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={IMAGES.download} />
              </TouchableOpacity>
            </View>
            {/* <View style={styles.view}>
            <Text style={styles.txt1}>Appointment Time</Text>
            <Text style={styles.txt}>{item.appointmenttime}</Text>
          </View> */}
            <View style={styles.view}>
              <Text style={styles.txt1}>Check In Date & Time</Text>
              <Text style={styles.txt}>{item.chekindate ? Timeformate(item.chekindate) : '-'}</Text>
            </View>
            <View style={[styles.view, { borderBottomWidth: 0 }]}>
              <Text style={styles.txt1}>Check Out Date & Time</Text>
              <Text style={styles.txt}>{item.checkoutdate ? Timeformate(item.checkoutdate) : '-'}</Text>
            </View>
          </View>
        </View>
      </>
    )
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      {loading && <Loader />}
      <FlatList data={itemData.stops} renderItem={renderDelivery} keyExtractor={item => item.id} />

      <Modal visible={visible} transparent={true}>
        <ImageViewer
          imageUrls={imagee} // Array of images
          enableSwipeDown={true} // Enables swipe down to close
          onSwipeDown={() => setVisible(false)} // Closes the viewer on swipe down
          onCancel={() => setVisible(false)} // Closes the viewer on cancel
          renderIndicator={(currentIndex, allSize) => (
            <>
              {allSize > 1 && <View style={{ position: 'absolute', top: 20, left: 20 }}>
                <Text style={{ color: Colors.white, fontSize: 15, fontFamily: Regular }}>
                  {currentIndex} / {allSize}
                </Text>
              </View>}
              <TouchableOpacity onPress={() => setVisible(false)} style={{ position: 'absolute', top: 20, right: 30 }}>
                <Text style={{ color: Colors.white, fontSize: 25 }}>X</Text>
              </TouchableOpacity>
            </>
          )}
        />
      </Modal>
      <Modal
        isVisible={modalVisible1}
        onBackdropPress={() => setModalVisible1(!modalVisible1)}
        style={styles.modal}
      >
        {/* <View style={styles.centeredView}> */}
        {/* <View style={styles.modalView}> */}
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
          <Text style={styles.modalText}>Trailer Open Photo</Text>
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
          numColumns={3}
          contentContainerStyle={{ alignSelf: 'center' }}
          renderItem={({ item, index }) => {
            const fileType = item?.endsWith(".pdf")
              ? "document"
              : "image";
            return (
              <View style={{ paddingHorizontal: 20, marginTop: 15 }}>


                <TouchableOpacity
                  onPress={() =>
                    handleFileOpen(
                      `${apiConstant.image}${item}`,
                    )
                  }
                  style={{ alignSelf: "center", marginTop: 10, justifyContent: 'center' }}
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
                      uri: `${apiConstant.image}${item}`,
                    }}
                  />
                  <Text style={{
                    fontFamily: Regular, color: "black", alignSelf: 'center', marginTop: 5

                  }}>
                    {index + 1}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
        {/* </View> */}
        {/* </View> */}
      </Modal>
      <Modal
        isVisible={modalVisible2}
        onBackdropPress={() => setModalVisible2(!modalVisible2)}
        style={styles.modal}
      >
        {/* <View style={styles.centeredView}>
          <View style={styles.modalView}> */}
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
          <Text style={styles.modalText}>Bill of Landing Photo</Text>
          <Pressable
            style={[styles.button, styles.buttonClose]}
            onPress={() => setModalVisible2(!modalVisible2)}
          >
            <Text style={styles.textStyle}>X</Text>
          </Pressable>
        </View>
        {/* <FlatList data={item.tenderimg} renderItem={({ item, index }) => { */}
        <FlatList
          contentContainerStyle={{ alignSelf: 'center' }}
          numColumns={3}
          data={selectdata}
          renderItem={({ item, index }) => {
            const fileType = item?.endsWith(".pdf")
              ? "document"
              : "image";
            return (
              <View style={{ paddingHorizontal: 20, marginTop: 15 }}>


                <TouchableOpacity
                  onPress={() =>
                    handleFileOpen(
                      `${apiConstant.image}${item}`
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
                      uri: `${apiConstant.image}${item}`,
                    }}
                  />
                  <Text style={{ fontFamily: Regular, color: "black", alignSelf: 'center', marginTop: 5 }}>
                    {index + 1}
                  </Text>
                </TouchableOpacity>

              </View>
            );
          }}
        />
        {/* </View>
        </View> */}
      </Modal>
      <Modal
        isVisible={modalVisible3}
        onBackdropPress={() => setModalVisible3(!modalVisible3)}
        style={styles.modal}
      >
        {/* <View style={styles.centeredView}>
          <View style={styles.modalView}> */}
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
          contentContainerStyle={{ alignSelf: 'center' }}
          numColumns={3}
          bounces={false}
          data={selectdata}
          renderItem={({ item, index }) => {
            const fileType = item?.endsWith(".pdf")
              ? "document"
              : "image";
            return (
              <View style={{ paddingHorizontal: 20, marginTop: 15 }}>

                <TouchableOpacity
                  onPress={() =>
                    handleFileOpen(`${apiConstant.image}${item}`)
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
                      uri: `${apiConstant.image}${item}`,
                    }}
                  />
                  <Text style={{ fontFamily: Regular, color: "black", alignSelf: 'center', marginTop: 5 }}>
                    {index + 1}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
        {/* </View>
        </View> */}
      </Modal>
    </SafeAreaView>
  );
}

export default Stop;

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
    flexDirection: 'row',
    marginTop: 24,
    marginHorizontal: 24,
    justifyContent: 'space-between',
    width: '100%',
    height: 80,
  },
  option: {
    width: 100,
    height: 40,
    alignItems: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    paddingTop: 12
  },
  selectedOption: {
    backgroundColor: Colors.primary,
  },
  optionText: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Medium
  },
  selectedOptionText: {
    color: Colors.white,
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
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 15,
    maxHeight: '80%'
  },
});
