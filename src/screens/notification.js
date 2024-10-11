
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import { Medium, Regular } from "../constant/styles";
import { getData } from "../utils/storeData";
import axios from "axios";
import apiConstant from "../api/apiConstant";
import Loader from "../componets/loder";

const chatData = [
  {
    id: "1",
    name: "Renew You Driver’s License",
    message: "Josh Carle driver’s license in expiring 1 month please renew and upload before July 19",
    time: "10 m",
    image: IMAGES.light, // replace with actual image URL
    status: "online", // or 'offline'
    read: false,
  },
  {
    id: "2",
    name: "New Trip",
    message: "You have been assigned a trip",
    time: "1 h",
    image: IMAGES.truck, // replace with actual image URL
    status: "offline", // or 'online'
    read: true,
  },
  {
    id: "3",
    name: "Temperature Update",
    message: "Please update temperature",
    time: "10 h",
    image: IMAGES.temp, // replace with actual image URL
    status: "away", // or 'online' or 'offline'
    read: true,
  },
];

const Notification = () => {
  const [dataaa, setDataaa] = useState([]);
  const [loading, setLoding] = useState(true);

  const handlegetdeliveriesApi = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.notifactionapi, requestData);
      if (res.data.success) {
        setDataaa(res.data.data);
        setLoding(false);
      } else {
        setLoding(false);
      }
    } catch (err) {
      setLoding(false);
      console.log("error", err);
      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  useEffect(() => {
    handlegetdeliveriesApi();
  }, [])

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // Displays in HH:MM format
  };
  const renderItem = ({ item, index }) => (
    <View style={styles.chatItem}>
      <View style={[styles.noti, { backgroundColor: "#F2F2FE" }]}>
        <Image source={item.type == "Message" ? IMAGES.message : IMAGES.truck} style={[styles.avatar, { tintColor: "#797EF6", resizeMode: 'stretch' }]} />
      </View>
      {/* <View style={[styles.noti, { backgroundColor: index === 0 ? "#E7F4FA" : index === 1 ? "#F2F2FE" : "#E6F9F0" }]}>
        <Image source={item.image} style={[styles.avatar, { tintColor: index === 0 ? "#1495CF" : index === 1 ? "#797EF6" : "#06C167" }]} />
      </View> */}
      <View>
        <View style={styles.chatDetails}>
          <Text style={styles.name}>{item.fromidname}</Text>
          <Text style={styles.time}>{formatTime(item.createdAt)}</Text>

        </View>
        <View style={styles.chatMeta}>
          <Text style={styles.message}>{item.message}</Text>

        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Notification"} />

      {/* <Input
        style={styles.searchBar}
        placeholder="Search"
        iconSource={IMAGES.search}
      /> */}
      {loading && <Loader />}
      {/* <View style={{ marginHorizontal: 24 }}> */}
      {/* <Text style={{ marginTop: 15, fontFamily: Medium, fontSize: 15, color: Colors.black, marginBottom: 15 }}>Today</Text> */}
      <FlatList
        showsVerticalScrollIndicator={false}
        bounces={false}
        data={dataaa}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ marginTop: 15, paddingBottom: 20, marginHorizontal: 24 }}
        ListEmptyComponent={() => {
          return (
            <View>
              <Image source={IMAGES.nonotification} style={{ height: 200, width: 190, alignSelf: 'center', marginTop: 50 }} resizeMode="stretch" />
              {/* <Text style={{ color: Colors.gray, fontSize: 18, fontFamily: Regular, alignSelf: 'center', marginTop: 10 }}>
                  No notifications
                </Text> */}
            </View>
          )
        }}
      />
      {/* <FlatList
          bounces={false}
          data={chatData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        /> */}
      {/* </View> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    // padding: 16,
  },
  chatItem: {
    flexDirection: "row",
    // alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatar: {
    width: 23,
    height: 22,
    borderRadius: 25,
    alignSelf: 'center'
  },
  chatDetails: {
    // flex: 1,
    marginLeft: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    // backgroundColor: "pink",
    width: "90%",
  },
  name: {
    // fontWeight: 'bold',
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
    // marginTop:5
    // backgroundColor: "pink",
  },
  message: {
    fontSize: 13,
    fontFamily: Regular,
    marginTop: 4,
    color: Colors.gray7,
    width: "88%",
    // backgroundColor: "red",
  },
  chatMeta: {
    // alignItems: "",
    flexDirection: "row",
    marginLeft: 12,
    // backgroundColor: "red",
    width: "100%",
    justifyContent: "space-between",
  },
  time: {
    fontSize: 12,
    color: Colors.gray7,
  },

  noti: { height: 34, width: 34, borderRadius: 5, justifyContent: 'center' }
});

export default Notification;
