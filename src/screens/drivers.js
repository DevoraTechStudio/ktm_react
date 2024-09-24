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
  Modal,
  Platform,
  PermissionsAndroid,
  Alert,
} from "react-native";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import DatePicker from "react-native-date-picker";
import { getData } from "../utils/storeData";
import ImageViewer from "react-native-image-zoom-viewer";
import apiConstant from "../api/apiConstant";
import RNFS from 'react-native-fs';
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import FileViewer from 'react-native-file-viewer';
import Loader from "../componets/loder";

const Drivers = ({ navigation }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const [visible, setVisible] = React.useState(false);
  const [imagee, setImagee] = React.useState([(url = "")]);
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);
  const DriverData = async () => {
    const DriverData = await getData("DriverData");
    setData(DriverData);
    console.log("dataaaadataaaadataaaadataaaa", DriverData);
  };
  // const { navigation } = props;
  useEffect(() => {
    DriverData();
  }, []);

  const deliveries = [
    {
      id: "1",
      name: data.firstname,
      tripmail: data.email,
      // locations: [
      //   '8HF8+78C, Jyamrukkot 33200, Nepal',
      //   '8GFV+6C, Beni 33200, Nepal',
      // ],
      invoiceNo: data.countery + data.phonenumber,
      address: data.driveraddress,
      bdate: data.driverbirthdate,
      hiredate: data.driverhiredate,
      // invoiceSubmitted: 'No',
      tenderConfirmation: IMAGES.eye,
      tenderDownload: IMAGES.download,
      proofOfDelivery: IMAGES.eye,
      leaseagreement: data.leaseagreement,
      rulesandregulation: data.rulesandregulation,
      insuranceexpiry: data.insuranceexpiry,
      drugtestexpiry: data.drugtestexpiry,
      driverfrontside: data.driverfrontside,
      driverbackside: data.driverbackside,
      dotmedical: data.dotmedical,
      substances: data.substances
      // lumperFees: 'Approve',
      // lumperFeesProof: IMAGES.eye,
    },
  ];

  const renderDelivery = ({ item }) => (
    <View
      style={{
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 10,
        overflow: "hidden",
        marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0,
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
        <View>
          <Text
            style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}
          >
            {item.name}
          </Text>
          <Text
            style={{ fontSize: 15, fontFamily: Medium, color: Colors.primary }}
          >
            {item.tripmail}
          </Text>
        </View>

        <View style={{ flexDirection: "row" }}></View>
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>Phone Number</Text>
          <Text style={styles.txt}>{item.invoiceNo}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Driver Address</Text>
          <Text style={[styles.txt, { width: 180, textAlign: 'right' }]}>{item.address}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Birth Date</Text>
          <Text style={styles.txt}>{item.bdate}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Hire Date</Text>
          <Text style={styles.txt}>{item.hiredate}</Text>
        </View>
        <View style={styles.view}>
          <View>
            <Text style={styles.txt2}>Lease Agreement</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.leaseagreementexpiry?data.leaseagreementexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            disabled={!item?.leaseagreement && true}
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.leaseagreement}`)
              // setImagee([{ url: `${apiConstant.image}${item.leaseagreement}` }])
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
              tintColor={!item.leaseagreement ? Colors.gray : Colors.black}
              source={item.tenderConfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleDownloadFile(`${apiConstant.image}${item.leaseagreement}`)
              // setImagee([{ url: `${apiConstant.image}${item.leaseagreement}` }])
              // downloadAndSaveFile(`${apiConstant.image}${item.leaseagreement}`)
              // downloadAndSaveToGallery(`${apiConstant.image}${item.leaseagreement}`, 'abcd')
            }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.view}>
          <View>
            <Text style={styles.txt2}>Rules and Regulation</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.rulesandregulationexpiry?data.rulesandregulationexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.rulesandregulation}`)
              // setImagee([{ url: `${apiConstant.image}${item.rulesandregulation}` }])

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
              tintColor={Colors.black}
              source={item.tenderConfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              // downloadAndSaveFile(`${apiConstant.image}${item.rulesandregulation}`)
              // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
            }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.view}>
          <View>
            <Text style={styles.txt2}>Insurance</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.insuranceexpiry?data.insuranceexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.insurance}`)
              // setImagee([{ url: `${apiConstant.image}${item.insurance}` }])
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
              tintColor={Colors.black}
              source={item.tenderConfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => {
            handleDownloadFile(`${apiConstant.image}${item.insurance}`)
            // downloadAndSaveFile(`${apiConstant.image}${item.insurance}`)
            // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
          }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.view}>
          <View>
            <Text style={styles.txt2}>Drug Test</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.drugtestexpiry?data.drugtestexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.drugtest}`)
              // setImagee([{ url: `${apiConstant.image}${item.drugtest}` }])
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
              tintColor={Colors.black}
              source={item.tenderConfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => {
            handleDownloadFile(`${apiConstant.image}${item.drugtest}`)
            // downloadAndSaveFile(`${apiConstant.image}${item.drugtest}`)
            // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
          }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.view}>
          <View>
            <Text style={styles.txt2}>Driver’s License Front& Back</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.driverfrontsideexpiry?data.driverfrontsideexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.driverfrontside}`)
              // setImagee([
              //   { url: `${apiConstant.image}${item.driverfrontside}` },
              //   {
              //     url: `${apiConstant.image}${item.driverbackside}`,
              //   },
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
              position: "absolute",
              right: 35,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.black}
              source={item.tenderConfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
           onPress={() => {
            handleDownloadFile(`${apiConstant.image}${item.driverfrontside}`)
            // downloadAndSaveFile(`${apiConstant.image}${item.driverfrontside}`)
            // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
          }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>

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
        </View>
        <View style={[styles.view]}>
          <View>
            <Text style={styles.txt2}>DOT Medical Card</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.dotmedicalexpiry?data.dotmedicalexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.dotmedical}`)
              // setImagee([{ url: `${apiConstant.image}${item.dotmedical}` }])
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
              tintColor={Colors.black}
              source={item.tenderConfirmation}
              />
          </TouchableOpacity>
          <TouchableOpacity
           onPress={() => {
            
            handleDownloadFile(`${apiConstant.image}${item.dotmedical}`)
            // downloadAndSaveFile(`${apiConstant.image}${item.dotmedical}`)
            // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
          }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        <View style={[styles.view, { borderBottomWidth: 0 }]}>
          <View>
            <Text style={styles.txt2}>Substance Participation</Text>
            <Text style={styles.txt1}>
              Expiration Date: {data.substancesexpiry?data.substancesexpiry:'--'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFileOpen(`${apiConstant.image}${item.substances}`)
              // setImagee([{ url: `${apiConstant.image}${item.substances}` }])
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
              tintColor={Colors.black}
              source={item.tenderConfirmation}
              />
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => {
            handleDownloadFile(`${apiConstant.image}${item.substances}`)
            // handleFileOpen(`${apiConstant.image}${item.substances}`)
            
            // downloadAndSaveFile(`${apiConstant.image}${item.substances}`)
            // downloadAndSaveToGallery(`${apiConstant.image}${item.rulesandregulation}`)
          }}
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
  const downloadFile = async (imageUrl) => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert('Permission not granted');
      return;
    }

    const fileName = imageUrl.split('/').pop();
    const downloadDest = `${RNFS.PicturesDirectoryPath}/${fileName}`;

    console.log('imageUrl', imageUrl);

    RNFS.downloadFile({
      fromUrl: imageUrl,
      toFile: downloadDest,
    })
      .promise.then(async res => {
        console.log('Image downloaded to:', downloadDest);
        console.log('res', res);
        if (Platform.OS === 'android') {
          // Notify the gallery about the new file on Android
          RNFS.scanFile(downloadDest).then(() => {
            Alert.alert('Image saved to gallery successfully!');
          });
        } else {
          // Save the image to the iOS Photos library
          await CameraRoll.save(downloadDest, { type: 'photo' });
          Alert.alert('Image saved to gallery successfully!');
        }
      })
      .catch(err => {
        console.log('Error downloading image:', err);
        Alert.alert('Failed to download image');
      });
  }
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
            console.log('File opened successfully');
            setLoading(false);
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
  // async function downloadAndSaveToGallery(imageUrl) {
  //   const hasPermission = await requestStoragePermission();
  //   if (!hasPermission) {
  //     Alert.alert('Permission not granted');
  //     return;
  //   }

  //   const fileName = imageUrl.split('/').pop();
  //   const downloadDest = `${RNFS.DocumentDirectoryPath}/${fileName}`;

  //   RNFS.downloadFile({
  //     fromUrl: imageUrl,
  //     toFile: downloadDest,
  //   })
  //     .promise.then(async res => {
  //       console.log('File downloaded to:', downloadDest);
  //       try {
  //         await CameraRoll.save(downloadDest, { type: 'photo' });
  //         Alert.alert('Image gallery માં successfully save થઇ ગઇ છે!');
  //       } catch (error) {
  //         Alert.alert('oops...! ' + error.message);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('Error downloading file:', err);
  //       Alert.alert('oops...!');
  //     });
  // }
  // async function downloadAndSaveToGallery(imageUrl) {
  //   const hasPermission = await requestStoragePermission();
  //   if (!hasPermission) {
  //     Alert.alert('Permission not granted');
  //     return;
  //   }

  //   const fileName = imageUrl.split('/').pop();
  //   const tempFilePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
  //   const publicFilePath = `${RNFS.PicturesDirectoryPath}/${fileName}`; // Public directory

  //   RNFS.downloadFile({
  //     fromUrl: imageUrl,
  //     toFile: tempFilePath,
  //   })
  //     .promise.then(async res => {
  //       try {
  //         await RNFS.moveFile(tempFilePath, publicFilePath); // Move file to public directory
  //         await CameraRoll.save(publicFilePath, { type: 'auto' });
  //         Alert.alert('Image saved to gallery successfully!');
  //       } catch (error) {
  //         Alert.alert('Failed to save image to gallery: ' + error.message);
  //         console.log('Failed to save image to gallery: ' + error.message);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('Error downloading file:', err);
  //       Alert.alert('Failed to download file');
  //     });
  // }
  // async function downloadAndSaveFile(imageUrl) {
  //   const fileName = imageUrl.split('/').pop();
  //   const downloadDest = `${RNFS.DocumentDirectoryPath}/${fileName}`;

  //   try {
  //     // Download the file
  //     await RNFS.downloadFile({
  //       fromUrl: imageUrl,
  //       toFile: downloadDest,
  //     }).promise;

  //     console.log('File downloaded to:', downloadDest);

  //     // For iOS, if you want to open the file
  //     if (Platform.OS === 'ios') {
  //       // Example: Open the file using a document viewer
  //       // You might need to use a library like `react-native-doc-viewer` for opening PDFs
  //       // import DocumentViewer from 'react-native-doc-viewer';
  //       // DocumentViewer.openDoc([{ url: downloadDest, fileName: fileName }], (error, url) => {
  //       //   if (error) {
  //       //     console.log('Error opening document:', error);
  //       //   }
  //       // });
  //       Alert.alert('File saved to documents directory.');
  //     } else {
  //       Alert.alert('File saved to documents directory.');


  //     }
  //   } catch (error) {
  //     console.log('Failed to save file:', error);
  //     Alert.alert('Failed to save file: ' + error.message);
  //   }
  // }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Driver"} />
      {loading && <Loader />}

      <FlatList
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

export default Drivers;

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
  txt2: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.primary,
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
    width: "100%",
    height: 80,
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
});
