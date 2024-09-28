import React, { useState, useCallback, useEffect } from "react";
import {
  Bubble,
  GiftedChat,
  InputToolbar,
  Send,
  Time,
} from "react-native-gifted-chat";
import { IMAGES } from "../constant/images";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../componets/header";
import { Regular } from "../constant/styles";
import { Colors } from "../constant/colors";
import { io } from "socket.io-client";
import { getData } from "../utils/storeData";
import api from "../api/apiCall";
import { launchImageLibrary } from "react-native-image-picker";
import apiConstant from "../api/apiConstant";

const Message = ({ route, navigation }) => {
  const socket = io("http://18.118.188.212:3004");
  const { item } = route.params;

  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [driver, setDriver] = useState("");

  useEffect(() => {
    dataaaaaaset();
    const fetchDataAndHandleSocket = async () => {
      try {
        const DriverData = await getData("DriverData");

        // IDs for fetching chat history
        const senderId = DriverData._id;
        const receiverId = item._id;
        const tripId = "123456";

        // Handle the socket events
        const handleSocketEvents = () => {
          socket.on("connect", () => {
            console.log("Connected to server");
            setIsConnected(true);
            socket.emit("fetch history", { senderId, receiverId, tripid: tripId });
          });

          socket.on("disconnect", () => {
            console.log("Disconnected from the server");
            setIsConnected(false);
          });

          socket.on("connect_error", (error) => {
            console.error("Connection error:", error.message);
            setIsConnected(false);
          });
          socket.on("chat history", (chatHistory) => {
            const filteredMessages = chatHistory
              .filter((chat) => chat.type === "mainchat" || chat.type === "image")
              .map((chat) => ({
                _id: chat._id || Math.random().toString(36).substring(7),
                text: chat.message,
                createdAt: new Date(chat.timestamp),
                user: {
                  _id: chat.senderId,
                  name: chat.sendername,
                },
                image: chat.attachment ? `${apiConstant.image}${chat.attachment}` : null, // Properly assign image
              }))
              .reverse();

            if (filteredMessages.length > 0) {
              setMessages(filteredMessages);
            }
          });

          socket.on("private message", (newMessage) => {
            // console.log("New message received:", newMessage);

            const formattedMessage = {
              _id: newMessage._id || Math.random().toString(36).substring(7),
              text: newMessage.message || '',
              createdAt: new Date(newMessage.timestamp),
              user: {
                _id: newMessage.senderId,
                name: newMessage.sendername,
                avatar: null,
              },
              attachment: newMessage.attachment ? `${apiConstant.image}${newMessage.attachment}` : null, // Add this line
            };

            setMessages((prevMessages) => GiftedChat.append(prevMessages, [formattedMessage]));
          });

        }

        handleSocketEvents();
      } catch (error) {
        console.error("Error in fetching data or setting up socket:", error.message);
      }
    };

    fetchDataAndHandleSocket();

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.off("chat history");
      socket.off("private message");
    };
  }, []);

  // const onSend = useCallback((messages = []) => {
  //   const messageText = messages[0]?.text || "";
  //   sendMessage(messageText);
  //   setMessages((previousMessages) =>
  //     GiftedChat.append(previousMessages, messages)
  //   );
  // }, []);
  const onSend = useCallback((messages = []) => {
    const messageText = messages[0]?.text || "";
    sendMessage(messageText); // Send message through the socket
  }, []);


  const dataaaaaaset = async () => {
    const DriverData = await getData("DriverData");
    setDriver(DriverData);
  };

  const sendMessage = async (messageText) => {
    const DriverData = await getData("DriverData");
    // console.log('DriverData', DriverData);

    const newMessage = {
      senderId: DriverData._id,
      token: DriverData.verifytoken,
      sendername: DriverData.firstname,
      receivername: item.firstname,
      receiverId: item._id,
      tripid: "123456",
      message: messageText,
      type: "mainchat",
      senderimg: DriverData.driverimg,
      timestamp: Date.now(),
    };

    socket.emit("private message", newMessage);
    try {
      const res = await api.chat(newMessage);
      if (!res.data) {
        console.error("Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const sendImageMessage = async (imageMessage) => {
    const DriverData = await getData("DriverData");

    const newMessage = {
      senderId: DriverData._id,
      token: DriverData.verifytoken,
      receivername: item.firstname,
      receiverId: item._id,
      tripid: "123456",
      type: "mainchat",
      senderimg: DriverData.driverimg,
      timestamp: Date.now(),
      attachment: imageMessage.image, // Include image data
    };


    try {
      socket.emit("private message", newMessage);
      const res = await api.chat(newMessage);
      if (!res.data.success) {
        console.error("Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err);
    }

    // Update the local state
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, imageMessage)
    );
  };

  const renderBubble = (props) => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: Colors.primary,
          },
          left: {
            backgroundColor: "#F0F4FF",
          },
        }}
        textStyle={{
          right: {
            color: "white",
            backgroundColor: Colors.primary,
            paddingVertical: 5,
            paddingHorizontal: 5,
            borderRadius: 15,
            fontFamily: Regular,
          },
          left: {
            color: Colors.black,
            backgroundColor: "#F0F4FF",
            borderRadius: 15,
            fontFamily: Regular,
          },
        }}
      />
    );
  };

  const renderMessageImage = (props) => {
    const { currentMessage } = props;

    // Check if there's an image
    const imageUri = currentMessage.image ? currentMessage.image : `${apiConstant.image}${currentMessage.attachment}`;

    if (imageUri) {
      return (
        <View style={{ margin: 5 }}>
          <Image
            source={{ uri: imageUri }}
            style={{ width: 150, height: 150, borderRadius: 15 }}
            resizeMode="cover"
          />
        </View>
      );
    }

    return null; // Return null if there's no image to display
  };

  const OpenGallery = () => {
    const options = {
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
      maxWidth: 800,
      maxHeight: 800,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log("User cancelled image picker");
      } else if (response.errorCode) {
        console.error("ImagePicker Error: ", response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        const imageUri = asset.uri;
        const base64 = asset.base64;

        // Create a message object with the image
        const imageMessage = {
          _id: Math.random().toString(36).substring(7),
          createdAt: new Date(),
          user: {
            _id: driver._id,
            name: driver.name || 'User', // Replace with actual user name
          },
          image: `data:${asset.type};base64,${base64}`, // Base64 image
        };

        // Send the image message
        sendImageMessage(imageMessage);
      }
    });
  };

  const renderSend = (props) => {
    return (
      <View style={{ flexDirection: "row", alignItems: 'center' }}>
        <TouchableOpacity onPress={OpenGallery} style={{ marginRight: 10 }}>
          <Image source={IMAGES.pin} style={{ height: 25, width: 25 }} />
        </TouchableOpacity>
        <Send {...props}>
          <View style={{ marginBottom: 6, marginRight: -10 }}>
            <Image source={IMAGES.send} style={{ height: 30, width: 30 }} />
          </View>
        </Send>
      </View>
    );
  };

  const renderTime = (props) => {
    return (
      <Time
        {...props}
        timeTextStyle={{
          left: {
            color: Colors.textGray,
            fontFamily: Regular,
            fontSize: 11,
          },
          right: {
            color: Colors.textGray,
            fontFamily: Regular,
            fontSize: 11,
          },
        }}
      />
    );
  };

  const MessengerBarContainer = (props) => {
    return (
      <InputToolbar
        {...props}
        containerStyle={{
          backgroundColor: Colors.darkgray,
          marginHorizontal: 20,
          borderRadius: 10,
          borderTopColor: "transparent",
        }}
      />
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        onback={() => navigation.goBack()}
        title={item.firstname}
      />
      <View style={{ flex: 1 }}>
        {messages.length === 0 && (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: Colors.textGray, fontFamily: Regular }}>
              No messages yet...!
            </Text>
          </View>
        )}
        <GiftedChat
          messages={messages}
          onSend={(messages) => {
            onSend(messages);
            console.log("messages=-=--==-", messages);
          }}
          user={{ _id: driver._id }}
          renderBubble={renderBubble}
          alwaysShowSend={true}
          renderSend={renderSend}
          renderInputToolbar={MessengerBarContainer}
          scrollToBottom
          scrollToBottomStyle={{ backgroundColor: Colors.litegray }}
          scrollToBottomComponent={() => (
            <View>
              <Text style={{ color: Colors.bluegray, fontSize: 20 }}>▼</Text>
            </View>
          )}
          renderAvatar={() => null}
          renderTime={renderTime}
          renderMessageImage={renderMessageImage} // Add this line
          textInputStyle={{ color: "#000" }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Message;
