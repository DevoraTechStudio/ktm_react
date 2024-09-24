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
import Modal from 'react-native-modal';

const chatData = [
  // {
  //   id: "1",
  //   firstname: "herry poter",
  //   message: "How Are You Zoe!!!",
  //   time: "02:25 PM",
  //   image: IMAGES.user, // replace with actual image URL
  //   status: "online", // or 'offline'
  //   read: false,
  // },
  // {
  //   id: "2",
  //   firstname: "Zoe Graham",
  //   message: "Hii",
  //   time: "02:25 PM",
  //   image: IMAGES.user1, // replace with actual image URL
  //   status: "offline", // or 'online'
  //   read: true,
  // },
  // {
  //   id: "3",
  //   firstname: "valiog jiyana",
  //   message: "Yesterday I was at 87 Wern Ddu Lane",
  //   time: "02:25 PM",
  //   image: IMAGES.user, // replace with actual image URL
  //   status: "away", // or 'online' or 'offline'
  //   read: true,
  // },
  // {
  //   id: "4",
  //   firstname: "kiolina riomika",
  //   message: "Yesterday I was at 87 Wern Ddu Lane",
  //   time: "02:25 PM",
  //   image: IMAGES.user, // replace with actual image URL
  //   status: "away", // or 'online' or 'offline'
  //   read: true,
  // },
];

const Chat = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoding] = useState(true);
  const [list, setList] = useState(chatData);
  const [visible, setVisible] = useState(false);
  const [filterType, setFilterType] = useState("admin");
  // Filter chat data based on the search query for both firstname and lastname
  const filteredChatData = list.filter((chat) => {
    const fullName = `${chat.firstname} ${chat?.lastname || ''}`.toLowerCase(); // Handle the case if lastname is undefined
    return fullName.includes(searchQuery.toLowerCase());
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Message", { item: item })}
      style={styles.chatItem}
    >
      <Image
        defaultSource={IMAGES.user}
        source={item.image ? item.image : { uri: `${apiConstant.image}${item.profileimg}` }}
        style={styles.avatar} />
      <View>
        <View style={styles.chatDetails}>
          <Text style={styles.name}>{item.firstname} {item?.lastname}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <View style={styles.chatMeta}>
          <Text style={styles.message}>{item.message}</Text>

          {!item.read ? (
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
  useEffect(() => {
    HandlePod();
  }, []);
  const HandlePod = async (lowerCaseType) => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      filter: lowerCaseType ? lowerCaseType : "admin",
    };
    // console.log('requestData', requestData);

    try {
      // setLoding(false);
      const res = await api.chatlist(requestData);
      // console.log("@@@@@@@@@@@@", requestData);
      // console.log("@@@@@@@@@@@@----", res.data);
      if (res.data.success) {
        setList(res.data.data);

        setLoding(false);
        // navigation.navigate("Home");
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
    setVisible(false); // Close the modal
    console.log('Selected filter type:', lowerCaseType); // Log the lowercase type
    HandlePod(lowerCaseType);
  };
  // Function to handle opening the modal
  const handleOpenFilterModal = () => {
    setVisible(true); // Open the modal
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
      {/* <View style={{ marginHorizontal: 24 }}> */}
      <FlatList
        showsVerticalScrollIndicator={false}
        bounces={false}
        data={filteredChatData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ marginHorizontal: 24, marginBottom: 200 }}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Image source={IMAGES.nochat} style={{ height: 300, width: 300, marginTop: 30 }} />
          </View>
        )}
      />
      {/* </View> */}

      <Modal isVisible={visible} onBackdropPress={() => setVisible(false)}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Filter</Text>
          <TouchableOpacity style={styles.modalButton} onPress={() => handleFilterSelect('Driver')}>
            <Text style={styles.modalButtonText}>Driver</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalButton} onPress={() => handleFilterSelect('Admin')}>
            <Text style={styles.modalButtonText}>Admin</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalButton} onPress={() => handleFilterSelect('Manager')}>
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
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  chatDetails: {
    marginLeft: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "88%",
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
    flexDirection: "row",
    marginLeft: 12,
    width: "88%",
    justifyContent: "space-between",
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
  },
  modalButton: {
    paddingVertical: 10,
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: Regular
  },
});

export default Chat;
