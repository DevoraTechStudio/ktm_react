
import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  DrawerContentScrollView,
  DrawerItem,
  createDrawerNavigator,
} from "@react-navigation/drawer";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular } from "../constant/styles";
import Home from "../screens/home";
import Delivery from "../screens/delivery";
import Notification from "../screens/notification";
import Setting from "../screens/setting";
import Mapview from "../screens/mapview";
import Financial from "../screens/financial";
import TruckInfo from "../screens/truckInfo";
import Trailer from "../screens/trailer";
import Message from "../screens/message";
import { heightPercentageToDP } from "react-native-responsive-screen";
import MapViewScreen from "../screens/mapview";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const { navigation } = props;
  return (
    <DrawerContentScrollView bounces={false} {...props} >
      <View style={styles.profileContainer}>
        <View style={styles.profileInfo}>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => navigation.navigate("Profile")}
          >
            <View style={styles.profileImageWrapper}>
              <View style={styles.profileImageInnerWrapper}>
                <Image source={IMAGES.user} style={styles.profileImage} />
              </View>
            </View>
            <View style={styles.profileTextContainer}>
              <Text style={styles.text}>JOSH@GMAIL.COM</Text>
              <View style={styles.unverifiedBadge}>
                <Text style={styles.unverifiedText}>Unverified</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.closeDrawer()}
            style={styles.closeButton}
          >
            <Image source={IMAGES.close} style={styles.closeIcon} />
          </TouchableOpacity>
        </View>
      </View>
      <Text
        style={[
          styles.text,
          { fontSize: 16, paddingLeft: 20, paddingBottom: 20 },
        ]}
      >
        General
      </Text>
      <DrawerItem
        label="Dashboard"
        onPress={() => navigation.navigate("Home")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.home2} style={styles.icon} />}
      />
      <DrawerItem
     
        label="Map View"
        onPress={() => navigation.navigate("MapViewScreen")}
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
        onPress={() => navigation.navigate("Financial")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.dashboard} style={styles.icon} />}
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
        onPress={() => navigation.navigate("Message")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => (
          <View>
            <Image source={IMAGES.message} style={styles.icon} />
          </View>
        )}
      />
      <DrawerItem
        label="Notification"
        onPress={() => navigation.navigate("Notification")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.notification3} style={styles.icon} />}
      />
      <DrawerItem
        label="Setting"
        onPress={() => navigation.navigate("Setting")}
        labelStyle={styles.drawerItemLabel}
        style={styles.drawerItem}
        icon={() => <Image source={IMAGES.setting1} style={styles.icon} />}
      />
      {/* <DrawerItem
                label="Setting"
                onPress={() => navigation.navigate('Setting')}
                labelStyle={styles.drawerItemLabel}
                style={styles.drawerItem}
                icon={() => <Image source={IMAGES.setting1} style={styles.icon} />}
            /> */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFE5E5",
          marginHorizontal: 20,
          borderRadius: 7,
          paddingHorizontal: 15,
          paddingVertical: 8,
          marginTop:heightPercentageToDP(1),marginBottom:20
        //   position:'absolute',bottom:20
        }}
      >
        <Image style={{ height: 25, width: 25 }} source={IMAGES.logout3} />
        <Text style={[styles.text, { fontSize: 14,paddingLeft:10 ,fontFamily:Regular}]}>Log Out</Text>
      </View>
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
    // backgroundColor:'red'
  },
  profileInfo: {
    flexDirection: "row",
    paddingHorizontal: 10,
    alignItems: "center",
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
  },
  text: {
    fontSize: 13,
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
    color: Colors.bluegray,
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
    alignItems: "center",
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
});

const DrawerScreen = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: Colors.white, // Change the background color to notice the border radius
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
        },
        drawerType: "front", // Ensure the drawer type is set to 'front'
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="Delivery" component={Delivery} />
      <Drawer.Screen name="Setting" component={Setting} />
      <Drawer.Screen name="Financial" component={Financial} />
      <Drawer.Screen name="TruckInfo" component={TruckInfo} />
      <Drawer.Screen name="Trailer" component={Trailer} />
      <Drawer.Screen name="Message" component={Message} />
      <Drawer.Screen name="Notification" component={Notification} />
      <Drawer.Screen name="MapViewScreen" component={MapViewScreen} />
    </Drawer.Navigator>
  );
};

export default DrawerScreen;
