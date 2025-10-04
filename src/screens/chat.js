import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from "react-native";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { getData } from "../utils/storeData";
import Loader from "../componets/loder";
import api from "../api/apiCall";
import apiConstant from "../api/apiConstant";
import Modal from "react-native-modal";
import { io } from "socket.io-client";
import { initSocket } from "../componets/socket";

const chatData = [
  // Example chat data
];

const Chat = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoding] = useState(true);
  const [list, setList] = useState(chatData);
  const [visible, setVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filterType, setFilterType] = useState("admin");
  const [driverData, setDriverData] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState({});
  const [lastMessages, setlastMessages] = useState([]);

  // Filter chat data based on the search query for both firstname and lastname
  const filteredChatData = list.filter((chat) => {
    const fullName = `${chat.firstname} ${chat?.lastname || ""}`.toLowerCase();
    const matchesSearchQuery = fullName.includes(searchQuery.toLowerCase());
    // const matchesDriverId = driverData && chat._id != driverData._id; // Match DriverData._id with chat._id
    return matchesSearchQuery;
  });

  useEffect(() => {
const socket = io("https://admin.ktm-logistics.com/", {
  query: {
    userId: driverData?._id,
  },
  transports: ["websocket"],   // 🚀 move outside query
});

  // 🔗 when connected
  socket.on("connect", () => {
    console.log("✅ Socket connected:", socket.id);
  });

  // ❌ when connection fails
  socket.on("connect_error", (err) => {
    console.log("❌ Connection error:", err.message);
  });

  // when disconnected
  socket.on("disconnect", (reason) => {
    console.log("⚠️ Disconnected:", reason);
  });

  // Listen for user status changes
  socket.on("user status", (data) => {
    const { userId, status } = data;
    updateUserStatus(userId, status);
  });

  // Listen for all online users
  socket.on("all online users", (users) => {
    let updatedUsers = {};
    users.forEach((userId) => {
      updatedUsers[userId] = "online";
    });
    setOnlineUsers(updatedUsers);
  });

  return () => {
    socket.disconnect();
  };
}, [driverData]);


  // Function to update the status of a user
 
//  useEffect(() => {
//   const setup = async () => {
//     const DriverData = await getData("DriverData");
//     setDriverData(DriverData);

//     // initialize socket globally
//     const socketInstance = initSocket(DriverData._id);

//     socketInstance.on("user status", (data) => {
//       updateUserStatus(data.userId, data.status);
//     });

//     socketInstance.on("all online users", (users) => {
//       let updatedUsers = {};
//       users.forEach((userId) => {
//         updatedUsers[userId] = "online";
//       });
//       setOnlineUsers(updatedUsers);
//     });
//   };
//   setup();
// }, []);
 
  const updateUserStatus = (userId, status) => {
    setOnlineUsers((prevState) => ({
      ...prevState,
      [userId]: status,
    }));
  };
  const formatTime = (timeString) => {
    if (!timeString) return ""; // Return an empty string if no time is provided
    const date = new Date(timeString);

    // Extract hours and minutes
    let hours = date.getHours();
    let minutes = date.getMinutes();

    // Format minutes to always have two digits (e.g., "04" instead of "4")
    minutes = minutes < 10 ? `0${minutes}` : minutes;

    // Return formatted time, e.g., "02:54"
    return `${hours}:${minutes}`;
  };

  const renderItem = ({ item, index }) => {
    const userStatus = onlineUsers[item._id] || "offline"; // Get status from onlineUsers or default to offline
    const lastMessageData = lastMessages.find(
      (msg) => msg.userId.split("-")[index] != item._id
    );

    const lastMessageTime = lastMessageData
      ? lastMessageData.lastMessageTime
      : null;
    const formattedTime = lastMessageTime ? formatTime(lastMessageTime) : "";

    return (
      <TouchableOpacity
        onPress={() => navigation.navigate("Message", { item: item })}
        style={styles.chatItem}
      >
        <View style={{ width: "15%" }}>
          <Image
            defaultSource={IMAGES.user}
            source={
              item.image
                ? item.image
                : { uri: `${apiConstant.image}${item.profileimg}` }
            }
            style={styles.avatar}
          />
          <View
            style={{
              height: 12,
              width: 12,
              borderRadius: 8,
              backgroundColor: userStatus === "online" ? "green" : Colors.gray,
              position: "absolute",
              right: 2,
              bottom: 2,
              borderWidth: 1,
              borderColor: Colors.white,
            }}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            width: "85%",
            justifyContent: "space-between",
          }}
        >
          <View style={styles.chatDetails}>
            <Text numberOfLines={1} style={styles.name}>
              {item.firstname} {item?.lastname}
            </Text>
            {/* <Text numberOfLines={1} style={styles.message}>{lastMessages[index]?.lastMessage}</Text> */}
            <Text numberOfLines={1} style={styles.message}>
              {lastMessages[index]?.lastMessageAttachment
                ? "Image"
                : lastMessages[index]?.lastMessage}
            </Text>
          </View>
          <View style={styles.chatMeta}>
            <Text style={styles.time}>{formattedTime}</Text>
            {lastMessages[index]?.lastMessageread == false ? (
              <View style={styles.unreadDot} />
            ) : (
              <View
                style={[styles.unreadDot, { backgroundColor: Colors.white }]}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    HandlePod(filterType);
  }, []);

  const HandlePod = async (lowerCaseType) => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    setDriverData(DriverData);
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      filter: lowerCaseType ? lowerCaseType : "driver",
    };

    try {
      const res = await api.chatlist(requestData);
      if (res.data.success) {
        setList(res.data.data);
        setlastMessages(res.data.lastMessages);
        // console.log("res.data.datares.data.data", requestData);
        setLoding(false);
      } else {
        setLoding(false);
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      setLoding(false);
    }
  };

  const handleFilterSelect = (type) => {
    const lowerCaseType = type.toLowerCase();
    setFilterType(lowerCaseType);
    setVisible(false); // Close the modal
    HandlePod(lowerCaseType);
  };

  // Function to handle opening the modal
  const handleOpenFilterModal = () => {
    setVisible(true); // Open the modal
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await HandlePod(filterType);
    setRefreshing(false); // End refreshing after the data is loaded
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Chat"} />
      {loading && <Loader />}
      <Input
        style={styles.searchBar}
        placeholder="Search"
        iconSource={IMAGES.search}
        value={searchQuery}
        onChangeText={(text) => setSearchQuery(text)}
        rightIcon={IMAGES.filter}
        tintColor={Colors.black}
        onPress={handleOpenFilterModal}
      />
      <FlatList
        showsVerticalScrollIndicator={false}
        // bounces={false}
        data={filteredChatData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ marginHorizontal: 20, marginBottom: 200 }}
        ListEmptyComponent={() => (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Image
              source={IMAGES.nochat}
              style={{ height: 300, width: 300, marginTop: 30 }}
            />
          </View>
        )}
        refreshControl={
          <RefreshControl
            tintColor={Colors.primary} // This works on iOS
            colors={[Colors.primary]}
            refreshing={refreshing}
            onRefresh={handleRefresh} // Handle refresh logic
          />
        }
      />

      <Modal isVisible={visible} onBackdropPress={() => setVisible(false)}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Filter</Text>
          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => handleFilterSelect("Driver")}
          >
            <Text style={styles.modalButtonText}>Driver</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => handleFilterSelect("Admin")}
          >
            <Text style={styles.modalButtonText}>Admin</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => handleFilterSelect("Manager")}
          >
            <Text style={styles.modalButtonText}>Manager</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  searchBar: {
    height: 40,
    borderColor: "#DFE5EA",
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10,
    backgroundColor: "#FAFBFE",
  },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    // backgroundColor: 'skyblue'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  chatDetails: {
    marginLeft: 12,
    // flexDirection: "row",
    // justifyContent: "space-between",
    width: "70%",
    // backgroundColor:'pink'
  },
  name: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
  },
  message: {
    fontSize: 13,
    fontFamily: Regular,
    marginTop: 8,
    color: Colors.black,
  },
  chatMeta: {
    // marginLeft: 12,
    // width: "87%",
    // flexDirection: "row",
    alignItems: "flex-end",
    // backgroundColor: 'gray'
  },
  time: {
    fontSize: 12,
    color: Colors.gray7,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginTop: 10,
  },
  modalContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: SemiBold,
    marginBottom: 15,
    color: Colors.black,
  },
  modalButton: {
    paddingVertical: 10,
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: Regular,
    color: Colors.black,
  },
});

export default Chat;
