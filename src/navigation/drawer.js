import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import {
  DrawerContentScrollView,
  DrawerItem,
  createDrawerNavigator,
} from "@react-navigation/drawer";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import Home from "../screens/home";
import Delivery from "../screens/delivery";
import Notification from "../screens/notification";
import Setting from "../screens/setting";
import Financial from "../screens/financial";
import TruckInfo from "../screens/truckInfo";
import Trailer from "../screens/trailer";
import Message from "../screens/message";
import { heightPercentageToDP } from "react-native-responsive-screen";
import MapViewScreen from "../screens/mapview";
import Drivers from "../screens/drivers";
import Mapview from "../screens/mapview";
import DocumentList from "../screens/documentList";
import Chat from "../screens/chat";
import Modal from "react-native-modal";
import { clearAllData, getData } from "../utils/storeData";
import apiConstant from "../api/apiConstant";
import axios from "axios";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible1, setModalVisible1] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);
  const [modalType, setModalType] = useState("");
  const [current, setcurrent] = useState("");
  const [data, setData] = useState("");
  const [dataaa, setDataaa] = useState("");
  const { navigation } = props;
  const toggleModal = (type = "") => {
    setModalType(type);
    setModalVisible(!isModalVisible);
  };
  const toggleModal1 = () => {
    setModalVisible1(!isModalVisible1);
  };
  const toggleModal2 = () => {
    setModalVisible2(!isModalVisible2);
  };
  const handleAction = () => {
    if (modalType === "logout") {
      clearAllData();
      toggleModal();
      navigation.navigate("Login");
      // clearAllData();
      // // props.navigation.replace("Login");
      // props.navigation.reset({
      //   index: 0,
      //   routes: [{ name: 'Login' }],
      // });
      // console.log("User logged out");
    }
    // toggleModal();
  };
  const getcurentTrip = async () => {
    // const dataaaa = await getData("CURRENTTRIPDATA");
    // const DriverData = await getData("DriverData");
    // setDataaa(DriverData)
    // setcurrent(dataaaa);
    // console.log("dataaaadataaaadataaaadataaaa", dataaaa);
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
                setDataaa(res.data.driver);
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
  const handlegetcurentTripnApi = async () => {
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.drivercurrenttrip, requestData);
      // console.log(DriverData, "@@@@@@@@@@@@");
      if (res.data.success) {
        navigation.navigate("MapViewScreen", { item: res.data.drivertrips[0] })
        console.log("successsuccesssuccesssuccesssuccess");
        
        setcurrent(res.data.success);
        setData(res.data.drivertrips)
        // setloding(false);
        // navigation.navigate("DrawerScreen");
        // await storeData("DriverData", res.data.driver);
      } else {
        console.log("elseelseelseelse");
        toggleModal1()
      }
    } catch (err) {
      console.log("error", err);

      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  useEffect(() => {
    getcurentTrip();
    // handlegetcurentTripnApi();
  }, []);

  return (
    <DrawerContentScrollView
      showsVerticalScrollIndicator={false}
      bounces={false}
      {...props}
    >
      <View style={styles.profileContainer}>
        <TouchableOpacity
          onPress={() => navigation.closeDrawer()}
          style={styles.closeButton}
        >
          <Image source={IMAGES.close} style={styles.closeIcon} />
        </TouchableOpacity>
        <View style={styles.profileInfo}>
          <TouchableOpacity
            style={{
              // flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => navigation.navigate("Profile")}
          >
            <View style={styles.profileImageWrapper}>
              <View style={styles.profileImageInnerWrapper}>
                <Image defaultSource={IMAGES.user} source={{ uri: `${apiConstant.image}${dataaa.driverimg}` }} style={styles.profileImage} />
              </View>
            </View>
            <View style={styles.profileTextContainer}>
              <Text style={styles.text}>{dataaa.email}</Text>
              {/* <View style={styles.unverifiedBadge}>
                <Text style={styles.unverifiedText}>Unverified</Text>
              </View> */}
            </View>
          </TouchableOpacity>

        </View>
      </View>
      {/* <Text style={[styles.text, { fontSize: 16, paddingLeft: 20, paddingBottom: 20 }]}>
        General
      </Text> */}
      <DrawerItem
        label="Dashboard"
        onPress={() => navigation.navigate("Home")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.home2} style={styles.icon} />}
      />
      <DrawerItem
        label="Map View"
        onPress={() => {
          handlegetcurentTripnApi();
          // current
          //   ? navigation.navigate("MapViewScreen", { item: data[0] })
          //   : toggleModal1();
        }}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.mapview} style={styles.icon1} />}
      />
      <DrawerItem
        label="Deliveries"
        onPress={() => navigation.navigate("Delivery")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.delivery} style={styles.icon1} />}
      />
      <DrawerItem
        label="Financial Dashboard"
        // onPress={toggleModal2}
        onPress={() => navigation.navigate("Financial")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.dashboard} style={styles.icon} />}
      />
      <DrawerItem
        label="Driver Info"
        onPress={() => navigation.navigate("Setting")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.user3} style={styles.icon} />}
      />
      <DrawerItem
        label="Documents"
        onPress={() => navigation.navigate("DocumentList")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.document} style={styles.icon} />}
      />
      <DrawerItem
        label="Truck Info"
        onPress={() => navigation.navigate("TruckInfo")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.truck} style={styles.icon} />}
      />
      <DrawerItem
        label="Trailer Info"
        onPress={() => navigation.navigate("Trailer")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.trailer} style={styles.icon} />}
      />
      <DrawerItem
        label="Messages"
        onPress={() => navigation.navigate("Chat")}
        // onPress={() => navigation.navigate("Message")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.message} style={styles.icon} />}
      />
      <DrawerItem
        label="Notification"
        // onPress={toggleModal2}
        onPress={() => navigation.navigate("Notification")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.notification3} style={styles.icon} />}
      />
      {/* <DrawerItem
        label="Setting"
        onPress={() => navigation.navigate("Setting")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.setting1} style={styles.icon} />}
      /> */}
      <TouchableOpacity
        onPress={() => toggleModal("logout")}
        style={styles.logoutButton}
      >
        <Image style={{ height: 25, width: 25 }} source={IMAGES.logout3} />
        <Text
          style={[
            styles.text,
            { fontSize: 14, paddingLeft: 10, fontFamily: Regular },
          ]}
        >
          Log Out
        </Text>
      </TouchableOpacity>
      {/* <Modal
        transparent={true}
        visible={isModalVisible}
        // animationType="slide"
        onRequestClose={toggleModal}
        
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
        onBackdropPress={toggleModal1}
        onBackButtonPress={toggleModal1}
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        isVisible={isModalVisible1}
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
            {/* <Image source={IMAGES.logout1} style={styles.modalImage} /> */}
            <Text style={[styles.modalTitle, { marginBottom: 30 }]}>
              Your trip not started yet
            </Text>
            <TouchableOpacity
              style={[styles.button, styles.confirmButton]}
              onPress={toggleModal1}
            >
              <Text style={[styles.buttonText, styles.confirmButtonText]}>
                ok
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal
        onBackdropPress={toggleModal2}
        onBackButtonPress={toggleModal2}
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
        isVisible={isModalVisible2}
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
            {/* <Image source={IMAGES.logout1} style={styles.modalImage} /> */}
            <Text style={[styles.modalTitle, { marginBottom: 30 }]}>
              Work is inprogress...
            </Text>
            <TouchableOpacity
              style={[styles.button, styles.confirmButton]}
              onPress={toggleModal2}
            >
              <Text style={[styles.buttonText, styles.confirmButtonText]}>
                ok
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
              {modalType === "logout"
                ? "Are You Sure You Want to Log Out Account?"
                : "Are You Sure You Want to Delete Account?"}
            </Text>
            <Text style={styles.modalMessage}>
              {modalType === "logout"
                ? "You will not be able to recover them afterwards."
                : "You will not be able to recover them afterwards."}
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
                  {modalType === "logout" ? "Yes, Log Out" : "Yes, Delete"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    marginTop: 20,
    borderRadius: 10,
    borderColor: Colors.gray4,
    marginBottom: 10,
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  profileInfo: {
    // paddingHorizontal: 10,
    als: "center",
  },
  profileImageWrapper: {
    backgroundColor: "#E6EFF7",
    height: 70,
    width: 70,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  profileImageInnerWrapper: {
    backgroundColor: "#C4DAED",
    height: 60,
    width: 60,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: {
    height: 50,
    width: 50,
    borderRadius: 30,
  },
  profileTextContainer: {
    paddingLeft: 10,
    marginTop: 10
  },
  text: {
    fontSize: 12,
    fontFamily: Medium,
    color: Colors.black,
  },
  unverifiedBadge: {
    backgroundColor: Colors.gray3,
    borderRadius: 7,
    marginTop: 5,
    width: 100,
  },
  unverifiedText: {
    marginTop: 0,
    paddingVertical: 5,
    alignSelf: "center",
    fontSize: 12,
    color: Colors.black,
  },
  closeButton: {
    position: "absolute",
    right: 20,
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center", zIndex: 30
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
  drawerItem: {
    marginVertical: 0,
  },
  drawerItemLabel: {
    fontSize: 15,
    fontFamily: Regular,
    color: Colors.bluegray,
    right: 15,
  },
  icon: {
    width: 24,
    height: 24,
  },
  icon1: {
    width: 22,
    height: 22,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFE5E5",
    marginHorizontal: 20,
    borderRadius: 7,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginTop: heightPercentageToDP(1),
    marginBottom: 20,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: Colors.white,
    // borderRadius: 10,
    // alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 24,
    // width: '80%',
  },
  modalImage: {
    height: 60,
    width: 60,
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
    width: "100%",
  },
  button: {
    paddingVertical: 10,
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

const DrawerScreen = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: Colors.white,
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
        },
        drawerType: "front",
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    // initialRouteName="MapViewScreen"
    >
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="Delivery" component={Delivery} />
      <Drawer.Screen name="Setting" component={Setting} />
      <Drawer.Screen name="DocumentList" component={DocumentList} />
      <Drawer.Screen name="Financial" component={Financial} />
      <Drawer.Screen name="TruckInfo" component={TruckInfo} />
      <Drawer.Screen name="Trailer" component={Trailer} />
      {/* <Drawer.Screen name="Message" component={Message} /> */}
      <Drawer.Screen name="Notification" component={Notification} />
      <Drawer.Screen name="MapViewScreen" component={MapViewScreen} />
      <Drawer.Screen name="Drivers" component={Drivers} />
      <Drawer.Screen name="Chat" component={Chat} />
    </Drawer.Navigator>
  );
};

export default DrawerScreen;
