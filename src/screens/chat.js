import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import { Medium, Regular } from "../constant/styles";

const chatData = [
  {
    id: "1",
    name: "herry poter",
    message: "How Are You Zoe!!!",
    time: "02:25 PM",
    image: IMAGES.user, // replace with actual image URL
    status: "online", // or 'offline'
    read: false,
  },
  {
    id: "2",
    name: "Zoe Graham",
    message: "Hii",
    time: "02:25 PM",
    image: IMAGES.user1, // replace with actual image URL
    status: "offline", // or 'online'
    read: true,
  },
  {
    id: "3",
    name: "valiog jiyana",
    message: "Yesterday I was at 87 Wern Ddu Lane",
    time: "02:25 PM",
    image: IMAGES.user, // replace with actual image URL
    status: "away", // or 'online' or 'offline'
    read: true,
  },
  {
    id: "4",
    name: "kiolina riomika",
    message: "Yesterday I was at 87 Wern Ddu Lane",
    time: "02:25 PM",
    image: IMAGES.user, // replace with actual image URL
    status: "away", // or 'online' or 'offline'
    read: true,
  },
];

const Chat = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter chat data based on the search query
  const filteredChatData = chatData.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Message", { item: item })}
      style={styles.chatItem}
    >
      <Image source={item.image} style={styles.avatar} />
      <View>
        <View style={styles.chatDetails}>
          <Text style={styles.name}>{item.name}</Text>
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

  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Chat"} />

      <Input
        style={styles.searchBar}
        placeholder="Search"
        iconSource={IMAGES.search}
        value={searchQuery}
        onChangeText={(text) => setSearchQuery(text)}
      />
      <View style={{ marginHorizontal: 24 }}>
        <FlatList
          bounces={false}
          data={filteredChatData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      </View>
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
});

export default Chat;
