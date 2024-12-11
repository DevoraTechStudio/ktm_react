import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular } from "../constant/styles";
import { io } from "socket.io-client";
import api from "../api/apiCall";
import { launchImageLibrary } from "react-native-image-picker";
import apiConstant from "../api/apiConstant";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Modal from "react-native-modal";
import ImageViewer from "react-native-image-zoom-viewer";
const CommentScreen = ({ route }) => {
  const { itemData } = route.params;
  // console.log('itemDataitemData', itemData);
  const [visible, setVisible] = React.useState(false);
  const [imagee, setImagee] = React.useState([(url = "")]);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [base, setBase] = useState("");

  // Connect to the Socket.IO server
  // const socket = io("https://ktm-logistics.com", {
  //   transports: ['websocket', 'polling']
  // });
  const socket = io("http://3.144.221.56:3004");

  useEffect(() => {
    const senderId = itemData.drivername._id;
    const receiverId = "66eeadb204b1388163091456"; // Replace with actual receiver ID
    const tripId = itemData._id;

    const handleSocketEvents = () => {
      socket.on("connect", () => {
        console.log("Connected to server");
        socket.emit("fetch history", { senderId, receiverId, tripid: tripId });
      });
      socket.on("chat history", (chatHistory) => {
        const filteredMessages = chatHistory.filter(
          (chat) => chat.tripid === tripId && chat.type === "commentchat"
        );
        if (filteredMessages.length > 0) {
          setMessages(filteredMessages);
        } else {
          console.log("No chat history found for this trip.");
        }
      });
      socket.on("private message", (newMessage) => {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      });
    };

    handleSocketEvents();

    return () => {
      socket.off();
    };
  }, []);

  const sendMessage = async () => {
    const newMessage = {
      senderId: itemData.drivername._id,
      sendername: itemData.drivername.firstname,
      receivername: itemData.manager.firstname,
      receiverId: itemData.manager._id,
      tripid: itemData._id,
      message: msg ? msg : null,
      type: "commentchat",
      attachment: base ? base : null,
      timestamp: Date.now(),
    };

    if (msg || base) {
      socket.emit("private message", newMessage);
      setMsg("");
      setBase("");

      // try {
      //   const res = await api.chat(newMessage);
      //   if (!res.data.success) {
      //     console.error("Failed to send message");
      //   }
      // } catch (err) {
      //   console.error("Error sending message:", err);
      // }
    }
  };
  const sendMessageImage = async (base) => {
    const newMessage = {
      senderId: itemData.drivername._id,
      sendername: itemData.drivername.firstname,
      receivername: "Sanjay",
      receiverId: "66eeadb204b1388163091456",
      tripid: itemData._id,
      // message: msg ? msg : null,
      type: "commentchat",
      attachment: base ? base : null,
      timestamp: Date.now(),
    };

    if (msg || base) {
      socket.emit("private message", newMessage);
      setMsg("");
      setBase("");

      try {
        const res = await api.chat(newMessage);
        if (!res.data.success) {
          console.error("Failed to send message");
        }
      } catch (err) {
        console.error("Error sending message:", err);
      }
    }
  };

  const openGallery = () => {
    const options = {
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        // setBase(response.assets[0].base64);
        const asset = response.assets[0];
        const base64 = asset.base64;
        const imageUri = `data:${asset.type};base64,${base64}`;
        setBase(imageUri);
        sendMessage(imageUri);
        // Create a message object with the image
      }
    });
  };

  const renderMessage = ({ item }) => {
    return (
      <View style={styles.commentView}>
        <View style={styles.comment}>
          <Text style={styles.commentName}>{item.sendername}</Text>
          <Text style={styles.commentDaysAgo}>
            {new Date(item.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              // hour12: false, // If you want a 24-hour format, set this to false. For 12-hour format, set it to true.
            })}
          </Text>
        </View>
        {item.message && <Text style={styles.commentText}>{item.message}</Text>}
        {item.attachment && (
          <TouchableOpacity
            onPress={() => {
              setVisible(true);
              setImagee([{ url: `${apiConstant.image}${item.attachment}` }]);
            }}
          >
            <Image
              source={{ uri: `${apiConstant.image}${item.attachment}` }}
              style={styles.image}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
        <Modal
          isVisible={visible}
          transparent={true}
          style={{
            margin: 0,
            bottom: 0,
            position: "absolute",
            backgroundColor: Colors.white,
            width: "100%",
            height: "100%",
            borderRadius: 10,
            // paddingVertical: 35,
          }}
        >
          <ImageViewer
            style={{ width: "100%", height: "90%" }}
            imageUrls={imagee} // Array of images
            enableSwipeDown={true} // Enables swipe down to close
            onSwipeDown={() => setVisible(false)} // Closes the viewer on swipe down
            onCancel={() => setVisible(false)} // Closes the viewer on cancel
            renderIndicator={(currentIndex, allSize) => (
              <>
                <TouchableOpacity
                  onPress={() => setVisible(false)}
                  style={{ position: "absolute", top: 20, right: 30 }}
                >
                  <Text style={{ color: Colors.white, fontSize: 25 }}>X</Text>
                </TouchableOpacity>
              </>
            )}
          />
        </Modal>
      </View>
    );
  };

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={35} // Adjust this as needed to move the input higher
        bounces={false}
      >
        <View style={styles.container}>
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 24 }}
            renderItem={renderMessage}
          />
        </View>

        <View style={styles.inputContainer}>
          <TouchableOpacity onPress={openGallery}>
            <Image source={IMAGES.pin} style={{ height: 25, width: 25 }} />
          </TouchableOpacity>
          <TextInput
            value={msg}
            onChangeText={setMsg}
            style={styles.textInput}
            placeholderTextColor={Colors.border1}
            placeholder="Type message..."
          />
          <TouchableOpacity onPress={sendMessage}>
            <Image source={IMAGES.send} style={{ height: 40, width: 40 }} />
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>

  );
};

export default CommentScreen;

const styles = StyleSheet.create({
  subContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    marginTop: 10,
    marginBottom: 50
  },
  comment: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  commentName: {
    fontFamily: Medium,
    fontSize: 14,
    color: Colors.black,
    // marginTop:4
  },
  commentDaysAgo: {
    fontFamily: Regular,
    fontSize: 14,
    color: Colors.gray7,
  },
  commentText: {
    fontFamily: Regular,
    fontSize: 13,
    color: Colors.gray7,
  },
  commentView: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    borderBottomColor: Colors.border,
  },
  image: {
    width: 150, // Set your desired width
    height: 150, // Set your desired height
    borderRadius: 8,
    marginVertical: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    alignSelf: "center",
    position: 'absolute', bottom: 0, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.gray
  },
  textInput: {
    flex: 1,
    marginLeft: 15,
    fontFamily: Regular,
    color: Colors.black,
  },
});
