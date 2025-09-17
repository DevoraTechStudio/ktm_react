import React, { useEffect, useState } from "react";
import Modal from "react-native-modal";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { heightPercentageToDP } from "react-native-responsive-screen";
import { launchImageLibrary } from "react-native-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearAllData, getData } from "../utils/storeData";
import apiConstant from "../api/apiConstant";
import axios from "axios";

// const DATA = [
//   { title: "First Name", dis: "Josh", icon: IMAGES.user4 },
//   { title: "Last Name", dis: "Josh", icon: IMAGES.name },
//   { title: "Phone Number", dis: "+1 1234567891", icon: IMAGES.call },
//   {
//     title: "Address",
//     dis: "21, Palm - Mina Jebel Ali - Dubai - United Arab Emirates, 563289",
//     icon: IMAGES.location,
//   },
//   { title: "Hire Date", dis: "12/12/1998", icon: IMAGES.calander2 },
//   { title: "Date of Birth", dis: "12/12/1998", icon: IMAGES.calander },
// ];

// const DATA1 = [
//   { title: "Rating", icon: IMAGES.star },
//   { title: "About Us", icon: IMAGES.info },
//   { title: "Send Feedback", icon: IMAGES.share },
//   { title: "Log Out", icon: IMAGES.logout },
//   { title: "Delete Account", icon: IMAGES.delete },
// ];
const { width, height } = Dimensions.get("screen");
const Profile = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [data, setdData] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const OpenGallery = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        setSelectedImage(response.assets[0].uri);
        console.log("Response.assets", response.assets);
      }
    });
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const getcurentTrip = async () => {
    // const DriverData = await getData("DriverData");
    // setdData(DriverData);
    const DriverData = await getData("DriverData");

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
                // setLoading(false);
                console.log("successssssss");
                setdData(res.data.driver);
            } else {
                console.log("loginfalsennnn");
                // setLoading(false);
                Alert.alert(res.data.message);
            }
        })
        .catch((err) => {
            setLoading(false);
            console.log("errorrrrrr", err);
        });
  };
  const handleAction = () => {
    // if (modalType === "logout") {
    RemoveAllKeys();
    // navigation.navigate("Login");
    // Handle logout logic here
    //   console.log("User logged out");
    // } else if (modalType === "deleteAccount") {
    //   navigation.navigate("Login");
    //   // Handle delete account logic here
    //   console.log("User account deleted");
    // }
    // toggleModal();
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity
      disabled
      style={styles.item}
      onPress={() => {
        // if (item.title === "Log Out") {
        //   toggleModal("logout");
        // } else if (item.title === "Delete Account") {
        //   toggleModal("deleteAccount");
        // }
      }}
    >
      <Image source={item.icon} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        {item.dis && <Text style={styles.description}>{item.dis}</Text>}
      </View>
    </TouchableOpacity>
  );
  const RemoveAllKeys = async () => {
    clearAllData();
    toggleModal();
    navigation.navigate("Login");
    // navigation.replace("Login");
    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: "Login" }],
    // });
  };
  useEffect(() => {
    getcurentTrip();
  }, []);

  const DATA = [
    { title: "First Name", dis: data?.firstname, icon: IMAGES.user4 },
    { title: "Last Name", dis: data?.lastname, icon: IMAGES.name },
    {
      title: "Phone Number",
      dis: `${data?.countery || ""}${data?.phonenumber || ""}`,
      icon: IMAGES.call,
    },
    { title: "Address", dis: data?.driveraddress, icon: IMAGES.location },
    { title: "Hire Date", dis: data?.driverhiredate, icon: IMAGES.calander2 },
    {
      title: "Date of Birth",
      dis: data?.driverbirthdate,
      icon: IMAGES.calander,
    },
  ];

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      {/* <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}> */}
      <View
        style={{
          position: "absolute",
          marginHorizontal: 24,
          top: Platform.OS == "ios" ? (height >= 700 ? 50 : 40) : 48,
          flexDirection: "row",
          alignItems: "center",
          zIndex: 30,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            borderRadius: 7,
            height: 30,
            width: 30,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: Colors.white,
          }}
        >
          <Image
            source={IMAGES.back}
            style={{
              height: 24,
              width: 24,
            }}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 17,
            fontFamily: SemiBold,
            color: Colors.white,
            left: 10,
          }}
        >
          Profile
        </Text>
      </View>
      <Image
        source={IMAGES.backtruck}
        style={{ height: Platform.OS == "ios" ? "12%" : "12%", width: "100%" }}
        resizeMode="stretch"
      />
      {/* <Header title={"Profile"}  edit name={"Edit Profile"} onPress={()=>navigation.navigate('EditProfile')} back /> */}
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* <View style={styles.profileContainer}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileInnerImageContainer}>
              <Image source={IMAGES.user} style={styles.profileImage} />
            </View>
          </View>
          <View style={styles.profileTextContainer}>
            <Text style={styles.text}>JOSH@GMAIL.COM</Text>
            <View style={styles.unverifiedContainer}>
              <Text style={styles.unverifiedText}>Unverified</Text>
            </View>
          </View>
        </View> */}
        <View style={{ alignSelf: "center", marginTop: 15, zIndex: 30, height: 130, width: 110 }}>
          {/* <TouchableOpacity style={{ zIndex: 30, height: 130, width: 110 }} onPress={OpenGallery}>
            <Image
              source={IMAGES.camera}
              style={{ height: 130, width: 110 }}
              resizeMode="stretch"
            />
          </TouchableOpacity> */}
          <Image
            source={{ uri: `${apiConstant.image}${data.driverimg}` }}
            defaultSource={IMAGES.user}
            style={{
              height: 100,
              width: 100,
              borderRadius: 50,
              alignSelf: "center",
              top: 10,
              borderWidth: 2,
              borderColor: '#CCE0EF',
              padding: 20,
              ...(data.driverimg ? {} : {
                height: 100,
                width: 100,
                borderRadius: 50,
                alignSelf: "center",
                top: 10,
                borderWidth: 2,
                borderColor: '#CCE0EF',
                padding: 20,
              }),
            }}
          />

        </View>
        <View>
          <FlatList
            bounces={false}
            data={DATA}
            renderItem={renderItem}
            contentContainerStyle={[
              styles.flatListContainer,
              { marginBottom: 50 },
            ]}
            keyExtractor={(item, index) => index.toString()}
          // ListHeaderComponent={() => (
          //   <Text style={[styles.title, styles.headerText]}>General</Text>
          // )}
          />

          {/* <FlatList
            bounces={false}
            data={DATA1}
            renderItem={renderItem}
            // contentContainerStyle={[styles.flatListContainer, { marginBottom: 100 }]}
            keyExtractor={(item, index) => index.toString()}
            ListHeaderComponent={() => (
              <Text style={[styles.title, styles.headerText]}>More Option</Text>
            )}
          /> */}
        </View>
      </ScrollView>
      <TouchableOpacity
        onPress={() => toggleModal()}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFE5E5",
          marginHorizontal: 20,
          borderRadius: 7,
          paddingHorizontal: 15,
          position: "absolute",
          bottom: 20,
          // justifyContent: "center",
          width: "85%",
          height: 45,
          alignSelf: "center",
        }}
      >
        <Image style={{ height: 25, width: 25 }} source={IMAGES.logout3} />
        <Text
          style={{
            fontSize: 16,
            paddingLeft: 10,
            fontFamily: SemiBold,
            fontSize: 15,
            color: Colors.black,
          }}
        >
          Log Out
        </Text>
      </TouchableOpacity>
      {/* <Modal
      onBackdropPress={toggleModal}
        // transparent={true}
        visible={isModalVisible}
        // animationType="slide"
        // onRequestClose={toggleModal}
        animationIn={'zoomIn'}
        animationOut={'zoomOut'}
        
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image source={IMAGES.logout1} style={styles.modalImage} />
            <Text style={styles.modalTitle}>
              {modalType === 'logout' ? 'Are You Sure You Want to Log Out Account?' : 'Are You Sure You Want to Delete Account?'}
            </Text>
            <Text style={styles.modalMessage}>
              {modalType === 'logout' ? 'You will not be able to recover them afterwards.' : 'You will not be able to recover them afterwards.'}
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.button} onPress={toggleModal}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={handleAction}>
                <Text style={[styles.buttonText, styles.confirmButtonText]}>
                  {modalType === 'logout' ? 'Yes, Log Out' : 'Yes, Delete'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}
      <Modal
        onBackdropPress={toggleModal}
        onBackButtonPress={toggleModal}
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        isVisible={isModalVisible}
        backdropOpacity={0.6}
        style={{}}
      >
        <View
          style={{
            backgroundColor: Colors.white,
            borderRadius: 10,
            // marginHorizontal: 24,
            position: "absolute",
            alignSelf: "center",
            flex: 1,
            width: "90%",
          }}
        >
          <View style={styles.modalContent}>
            <Image source={IMAGES.logout1} style={styles.modalImage} />
            <Text style={styles.modalTitle}>

              Are you sure you want to
              log out?
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.button} onPress={toggleModal}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.confirmButton]}
                onPress={handleAction}
              >
                <Text style={[styles.buttonText, styles.confirmButtonText]}>
                  Yes, Log Out
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* </SafeAreaView> */}
    </>
  );
};

export default Profile;

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 5,
  },
  item: {
    flexDirection: "row",
    paddingVertical: 8,
    alignItems: "center",
  },
  icon: {
    width: RFValue(32),
    height: RFValue(32),
    marginRight: 10,
    borderRadius: 2,
  },
  textContainer: {
    flex: 1,
  },
  modalImage: {
    height: 60,
    width: 60,
  },
  title: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
  },
  description: {
    fontSize: 13,
    color: Colors.textGray,
    fontFamily: Medium,
    marginTop: 2,
  },
  profileContainer: {
    marginTop: 20,
    marginHorizontal: 24,
    height: "22%",
    borderRadius: 10,
    borderColor: Colors.gray4,
    borderWidth: 1,
    flexDirection: "row",
    paddingHorizontal: 10,
    alignItems: "center",
  },
  profileImageContainer: {
    backgroundColor: "#E6EFF7",
    height: 80,
    width: 80,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  profileInnerImageContainer: {
    backgroundColor: "#C4DAED",
    height: 70,
    width: 70,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  profileTextContainer: {
    paddingLeft: 10,
  },
  unverifiedContainer: {
    backgroundColor: Colors.gray3,
    borderRadius: 7,
    marginTop: 5,
    width: 120,
  },
  unverifiedText: {
    marginTop: 0,
    paddingVertical: 5,
    alignSelf: "center",
    fontSize: 12,
    fontFamily: Medium,
    color: Colors.black,
  },
  flatListContainer: {
    marginHorizontal: 24,
    marginTop: 20,
  },
  headerText: {
    paddingBottom: 15,
    fontSize: 18,
  },
  modalContent: {
    backgroundColor: Colors.white,
    // padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 15,
    paddingVertical: 15,
    paddingHorizontal: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 10,
    textAlign: "center",
    marginTop: 10,
  },
  modalMessage: {
    fontSize: 14,
    color: Colors.textGray,
    textAlign: "center",
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%", marginTop: 15
  },
  button: {
    paddingVertical: 10,
    // paddingHorizontal: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginHorizontal: 10,
    width: "45%",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Medium,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
  },
  confirmButtonText: {
    color: Colors.white,
  },
});
