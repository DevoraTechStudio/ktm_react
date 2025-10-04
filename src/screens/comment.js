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

  const [visible, setVisible] = useState(false);
  const [imagee, setImagee] = useState([{ url: "" }]);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [base, setBase] = useState("");

  // --- Socket setup ---
  const socket = io("https://admin.ktm-logistics.com/", {
    transports: ["websocket", "polling"],
    reconnection: true,
  });

  useEffect(() => {
    const senderId = itemData.drivername._id;
    const receiverId = itemData.manager._id;
    const tripId = itemData._id;

    socket.on("connect", () => {
      console.log("✅ Connected to server");
      socket.emit("fetch history", { senderId, receiverId, tripid: tripId });
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Connection error:", err.message);
    });

    socket.on("disconnect", (reason) => {
      console.log("⚠️ Disconnected:", reason);
    });

    socket.on("chat history", (chatHistory) => {
      const filtered = chatHistory.filter(
        (c) => c.tripid === tripId && c.type === "commentchat"
      );
      setMessages(filtered);
    });

    socket.on("private message", (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    return () => {
      socket.off();
    };
  }, []);

  // --- Send text message ---
  const sendMessage = () => {
    if (!msg && !base) return;

    const newMessage = {
      senderId: itemData.drivername._id,
      sendername: itemData.drivername.firstname,
      receiverId: itemData.manager._id,
      receivername: itemData.manager.firstname,
      tripid: itemData._id,
      message: msg || null,
      attachment: base || null,
      type: "commentchat",
      timestamp: Date.now(),
    };

    socket.emit("private message", newMessage);
    setMessages((prev) => [...prev, newMessage]); // Optimistic update
    setMsg("");
    setBase("");
  };

  // --- Open gallery ---
  const openGallery = () => {
    launchImageLibrary(
      { mediaType: "photo", includeBase64: true, quality: 0.5 },
      (response) => {
        if (!response.didCancel && response.assets) {
          const asset = response.assets[0];
          const base64Uri = `data:${asset.type};base64,${asset.base64}`;
          setBase(base64Uri);
          sendMessage(); // Send image immediately
        }
      }
    );
  };

  // --- Render each message ---
  const renderMessage = ({ item }) => (
    <View style={styles.commentView}>
      <View style={styles.comment}>
        <Text style={styles.commentName}>{item.sendername}</Text>
        <Text style={styles.commentDaysAgo}>
          {new Date(item.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
      {item.message && <Text style={styles.commentText}>{item.message}</Text>}
      {item.attachment && (
        <TouchableOpacity
          onPress={() => {
            setVisible(true);
            setImagee([{ url: item.attachment.includes("data:") ? item.attachment : `${apiConstant.image}${item.attachment}` }]);
          }}
        >
          <Image
            source={{ uri: item.attachment.includes("data:") ? item.attachment : `${apiConstant.image}${item.attachment}` }}
            style={styles.image}
            resizeMode="cover"
          />
        </TouchableOpacity>
      )}
      <Modal isVisible={visible} style={{ margin: 0 }}>
        <ImageViewer
          imageUrls={imagee}
          enableSwipeDown
          onSwipeDown={() => setVisible(false)}
          renderIndicator={() => null}
        />
      </Modal>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={35}
        bounces={false}
      >
        <View style={styles.container}>
          <FlatList
            data={messages}
            keyExtractor={(item, index) => item.timestamp?.toString() || index.toString()}
            renderItem={renderMessage}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        </View>
        <View style={styles.inputContainer}>
          <TouchableOpacity onPress={openGallery}>
            <Image source={IMAGES.pin} style={{ width: 25, height: 25 }} />
          </TouchableOpacity>
          <TextInput
            value={msg}
            onChangeText={setMsg}
            style={styles.textInput}
            placeholder="Type message..."
            placeholderTextColor={Colors.border1}
          />
          <TouchableOpacity onPress={sendMessage}>
            <Image source={IMAGES.send} style={{ width: 40, height: 40 }} />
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
