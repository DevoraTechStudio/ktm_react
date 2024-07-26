// import React from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   TextInput,
//   Image,
//   StyleSheet,
//   SafeAreaView,
// } from "react-native";
// import Header from "../componets/header";
// import { IMAGES } from "../constant/images";
// import { Colors } from "../constant/colors";
// import Input from "../componets/input";
// import { Medium, Regular } from "../constant/styles";

// const chatData = [
//   {
//     id: "1",
//     name: "Zoe Graham",
//     message: "How Are You Zoe!!!",
//     time: "02:25 PM",
//     image: IMAGES.user, // replace with actual image URL
//     status: "online", // or 'offline'
//     read: false,
//   },
//   {
//     id: "2",
//     name: "Zoe Graham",
//     message: "Hii",
//     time: "02:25 PM",
//     image: IMAGES.user1, // replace with actual image URL
//     status: "offline", // or 'online'
//     read: true,
//   },
//   {
//     id: "3",
//     name: "Eduardo Dutra",
//     message: "Yesterday I was at 87 Wern Ddu Lane",
//     time: "02:25 PM",
//     image: IMAGES.user, // replace with actual image URL
//     status: "away", // or 'online' or 'offline'
//     read: true,
//   },
// ];

// const Chat = () => {
//   const renderItem = ({ item }) => (
//     <View style={styles.chatItem}>
//       <Image source={item.image} style={styles.avatar} />
//       <View>
//         <View style={styles.chatDetails}>
//           <Text style={styles.name}>{item.name}</Text>
//           <Text style={styles.time}>45gr4twt{item.time}rf</Text>
//         </View>
//         <View style={styles.chatMeta}>
//           <Text style={styles.message}>{item.message}</Text>

//           {!item.read ? (
//             <View style={styles.unreadDot} />
//           ) : (
//             <View
//               style={[styles.unreadDot, { backgroundColor: Colors.white }]}
//             />
//           )}
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <Header back title={"Chat"} />

//       <Input
//         style={styles.searchBar}
//         placeholder="Search"
//         iconSource={IMAGES.search}
//       />
//       <View style={{ marginHorizontal: 24 }}>
//         <FlatList
//           data={chatData}
//           renderItem={renderItem}
//           keyExtractor={(item) => item.id}
//         />
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.white,
//     // padding: 16,
//   },
//   searchBar: {
//     height: 40,
//     borderColor: "#DFE5EA",
//     borderWidth: 1,
//     borderRadius: 5,
//     // paddingHorizontal: 16,
//     // marginBottom: 16,
//     marginTop: 20,
//     backgroundColor: "#FAFBFE",
//   },
//   chatItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//   },
//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//   },
//   chatDetails: {
//     // flex: 1,
//     marginLeft: 12,
//     flexDirection: "row",
//     // justifyContent: "space-between",
//     backgroundColor: "pink",
//     width: "120%",
//   },
//   name: {
//     // fontWeight: 'bold',
//     fontSize: 15,
//     fontFamily: Medium,
//     // marginTop:5
//     // backgroundColor: "pink",
//   },
//   message: {
//     fontSize: 13,
//     fontFamily: Regular,
//     marginTop: 8,
//     // width: 200,
//     // backgroundColor: "red",
//   },
//   chatMeta: {
//     alignItems: "flex-end",
//     flexDirection: "row",
//     marginLeft: 12,
//     backgroundColor: "red",
//     width: "120%",
//   },
//   time: {
//     fontSize: 12,
//     color: Colors.black,
//   },
//   unreadDot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: Colors.primary,
//   },
// });

// export default Chat;
import React from "react";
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
    name: "Zoe Graham",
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
    name: "Eduardo Dutra",
    message: "Yesterday I was at 87 Wern Ddu Lane",
    time: "02:25 PM",
    image: IMAGES.user, // replace with actual image URL
    status: "away", // or 'online' or 'offline'
    read: true,
  },
];

const Chat = ({ navigation }) => {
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
      />
      <View style={{ marginHorizontal: 24 }}>
        <FlatList
        bounces={false}
          data={chatData}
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
    // padding: 16,
  },
  searchBar: {
    height: 40,
    borderColor: "#DFE5EA",
    borderWidth: 1,
    borderRadius: 5,
    // paddingHorizontal: 16,
    // marginBottom: 16,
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
    // flex: 1,
    marginLeft: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    // backgroundColor: "pink",
    width: "88%",
  },
  name: {
    // fontWeight: 'bold',
    fontSize: 15,
    fontFamily: Medium,
    // marginTop:5
    // backgroundColor: "pink",
    color: Colors.black,
  },
  message: {
    fontSize: 13,
    fontFamily: Regular,
    marginTop: 8,
    color: Colors.black,
    // width: "88%",
    // backgroundColor: "red",
  },
  chatMeta: {
    // alignItems: "",
    flexDirection: "row",
    marginLeft: 12,
    // backgroundColor: "red",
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
