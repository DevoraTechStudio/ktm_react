import React, { useState } from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity, ScrollView, Modal, Alert } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import DatePicker from 'react-native-date-picker';
import ImageViewer from 'react-native-image-zoom-viewer';
import apiConstant from '../api/apiConstant';
import RNFS from 'react-native-fs';
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import FileViewer from 'react-native-file-viewer';
import Loader from '../componets/loder';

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
  const Timeformate=(date123)=>{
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

  const renderDelivery = ({ item, index }) =>{
    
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
              disabled={!item?.traileropenphoto && true}
              onPress={() => {
                handleFileOpen(`${apiConstant.image}${item.traileropenphoto}`)
                // setImagee([{ url: `${apiConstant.image}${item?.leaseagreement}` }])
                // setVisible(true);
              }} style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
              <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={!item.traileropenphoto ? Colors.gray : Colors.black} source={IMAGES.eye} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleDownloadFile(`${apiConstant.image}${item.traileropenphoto}`)
              }}
              style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: !item.traileropenphoto ? Colors.gray : Colors.primary }}>
              <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={IMAGES.download} />
            </TouchableOpacity>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Bill of Landing Photo</Text>
            <TouchableOpacity
              disabled={!item?.billandingphoto && true}
              onPress={() => {
                handleFileOpen(`${apiConstant.image}${item.billandingphoto}`)
                // setImagee([{ url: `${apiConstant.image}${item?.billandingphoto}` }])
                // setVisible(true);
              }} style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
              <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={!item.billandingphoto ? Colors.gray : Colors.black} source={IMAGES.eye} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleDownloadFile(`${apiConstant.image}${item.billandingphoto}`)
              }}
              style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor:  !item.billandingphoto ? Colors.gray : Colors.primary }}>
              <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={IMAGES.download} />
            </TouchableOpacity>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Lumper Fee</Text>
            <TouchableOpacity
              disabled={!item?.lumperfeephoto && true}
              onPress={() => {
                handleFileOpen(`${apiConstant.image}${item.lumperfeephoto}`)
                // setImagee([{ url: `${apiConstant.image}${item?.lumperfeedes}` }])
                // setVisible(true);
              }} style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
              <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={!item.lumperfeephoto ? Colors.gray : Colors.black} source={IMAGES.eye} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleDownloadFile(`${apiConstant.image}${item.lumperfeephoto}`)
              }}
              style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: !item.lumperfeephoto ? Colors.gray : Colors.primary }}>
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
  )};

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
});
