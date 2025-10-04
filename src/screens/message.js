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
import ImageViewer from "react-native-image-zoom-viewer";
import Modal from "react-native-modal";
import { getSocket } from "../componets/socket";

const Message = ({ route, navigation }) => {
  const socket = io("https://admin.ktm-logistics.com/");
  const { item } = route.params;

  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [driver, setDriver] = useState("");
  const [visible, setVisible] = React.useState(false);
const [imagee, setImagee] = React.useState([{ url: "" }]);
  // useEffect(() => {
  //   dataaaaaaset();
  //   const fetchDataAndHandleSocket = async () => {
  //     try {
  //       const DriverData = await getData("DriverData");

  //       // IDs for fetching chat history
  //       const senderId = DriverData._id;
  //       const receiverId = item._id;
  //       const tripId = "123456";

  //       // Handle the socket events
  //       const handleSocketEvents = () => {
  //         socket.on("connect", () => {
  //           console.log("Connected to server");
  //           setIsConnected(true);
  //           socket.emit("fetch history", {
  //             senderId,
  //             receiverId,
  //             tripid: tripId,
  //           });
  //         });

  //         socket.on("disconnect", () => {
  //           console.log("Disconnected from the server");
  //           setIsConnected(false);
  //         });

  //         socket.on("connect_error", (error) => {
  //           console.error("Connection error:", error.message);
  //           setIsConnected(false);
  //         });
  //         socket.on("chat history", (chatHistory) => {
  //           const filteredMessages = chatHistory
  //             .filter(
  //               (chat) => chat.type === "mainchat" || chat.type === "image"
  //             )
  //             .map((chat) => ({
  //               _id: chat._id || Math.random().toString(36).substring(7),
  //               text: chat.message,
  //               createdAt: new Date(chat.timestamp),
  //               user: {
  //                 _id: chat.senderId,
  //                 name: chat.sendername,
  //               },
  //               image: chat.attachment
  //                 ? `${apiConstant.image}${chat.attachment}`
  //                 : null, // Properly assign image
  //             }))
  //             .reverse();

  //           if (filteredMessages.length > 0) {
  //             setMessages(filteredMessages);
  //           }
  //         });

  //         socket.on("private message", (newMessage) => {
  //           // console.log("New message received:", newMessage);

  //           const formattedMessage = {
  //             _id: newMessage._id || Math.random().toString(36).substring(7),
  //             text: newMessage.message || "",
  //             createdAt: new Date(newMessage.timestamp),
  //             user: {
  //               _id: newMessage.senderId,
  //               name: newMessage.sendername,
  //               avatar: null,
  //             },
  //             attachment: newMessage.attachment
  //               ? `${apiConstant.image}${newMessage.attachment}`
  //               : null, // Add this line
  //           };

  //           setMessages((prevMessages) =>
  //             GiftedChat.append(prevMessages, [formattedMessage])
  //           );
  //         });
  //       };

  //       handleSocketEvents();
  //     } catch (error) {
  //       console.error(
  //         "Error in fetching data or setting up socket:",
  //         error.message
  //       );
  //     }
  //   };

  //   fetchDataAndHandleSocket();

  //   return () => {
  //     socket.off("connect");
  //     socket.off("disconnect");
  //     socket.off("connect_error");
  //     socket.off("chat history");
  //     socket.off("private message");
  //   };
  // }, []);

  // const onSend = useCallback((messages = []) => {
  //   const messageText = messages[0]?.text || "";
  //   sendMessage(messageText);
  //   setMessages((previousMessages) =>
  //     GiftedChat.append(previousMessages, messages)
  //   );
  // }, []);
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
            socket.emit("fetch history", {
              senderId,
              receiverId,
              tripid: tripId,
            });

            // Emit 'mark as read' when connecting or fetching chat history
            socket.emit("mark as read", {
              senderId: receiverId, // Receiver is the person you're chatting with
              receiverId: senderId, // Sender is the driver (current user)
            });
          });

          socket.on("disconnect", () => {
            console.log("Disconnected from the server");
            setIsConnected(false);
          });

          socket.on("connect_error", (error) => {
            console.error("Connection error:", error.message);
            console.log("Details: ", error);
            setIsConnected(false);
          });

          socket.on("chat history", (chatHistory) => {
            const filteredMessages = chatHistory
              .filter(
                (chat) => chat.type === "mainchat" || chat.type === "image"
              )
              .map((chat) => ({
                _id: chat._id || Math.random().toString(36).substring(7),
                text: chat.message,
                createdAt: new Date(chat.timestamp),
                user: {
                  _id: chat.senderId,
                  name: chat.sendername,
                },
                image: chat.attachment
                  ? `${apiConstant.image}${chat.attachment}`
                  : null, // Properly assign image
              }))
              .reverse();

            if (filteredMessages.length > 0) {
              console.log('==-=-=-=',filteredMessages);
              
              setMessages(filteredMessages);
            }

            // Emit 'mark as read' once messages are displayed to the user
            socket.emit("mark as read", {
              senderId: receiverId, // Receiver is the person you're chatting with
              receiverId: senderId, // Sender is the driver (current user)
            });
          });

          socket.on("private message", (newMessage) => {
            const formattedMessage = {
              _id: newMessage._id || Math.random().toString(36).substring(7),
              text: newMessage.message || "",
              createdAt: new Date(newMessage.timestamp),
              user: {
                _id: newMessage.senderId,
                name: newMessage.sendername,
                avatar: null,
              },
              attachment: newMessage.attachment
                ? `${apiConstant.image}${newMessage.attachment}`
                : null,
            };

            setMessages((prevMessages) =>
              GiftedChat.append(prevMessages, [formattedMessage])
            );

            // Emit 'mark as read' when a new message is received
            socket.emit("mark as read", {
              senderId: newMessage.senderId, // Receiver is the sender of the new message
              receiverId: DriverData._id, // Sender is the driver (current user)
            });
          });
        };

        handleSocketEvents();
      } catch (error) {
        console.error(
          "Error in fetching data or setting up socket:",
          error.message
        );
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

// useEffect(() => {
//   dataaaaaaset();
//   const fetchData = async () => {
//     const DriverData = await getData("DriverData");
//     setDriver(DriverData);
// console.log("DriverDataDriverData",DriverData);

//     const socket = getSocket(); // same socket instance
// console.log("Socket connected??", socket.connected);
//     socket.on("connect", () => {
//       console.log("Connected to server");
//       socket.emit("fetch history", {
//         senderId: DriverData._id,
//         receiverId: item._id,
//         tripid: "123456",
//       });

//       socket.emit("mark as read", {
//         senderId: item._id,
//         receiverId: DriverData._id,
//       });
//     });

//     socket.on("chat history", (chatHistory) => {
//       // handle history
//     });

//     socket.on("private message", (newMessage) => {
//       // handle new msg
//     });
//   };

//   fetchData();

//   return () => {
//     const socket = getSocket();
//     console.log("Socket connected?........", socket.connected);
//     socket.off("chat history");
//     socket.off("private message");
//     socket.off("connect");
//     socket.off("disconnect");
//   };
// }, []);

  const onSend = useCallback((messages = []) => {
    const messageText = messages[0]?.text || "";
    sendMessage(messageText); // Send message through the socket
  }, []);

  const dataaaaaaset = async () => {
    const DriverData = await getData("DriverData");
    setDriver(DriverData);
    console.log("DriverDataDriverData",DriverData);
    
  };

  const sendMessage = async (messageText) => {
    const DriverData = await getData("DriverData");
    // console.log('DriverData', DriverData);
// const socket = getSocket();
console.log("Socket connected?232323", socket.connected);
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
    // try {
    //   const res = await api.chat(newMessage);
    //   if (!res.data) {
    //     console.error("Failed to send message");
    //   }
    // } catch (err) {
    //   console.error("Error sending message:", err);
    // }
  };

  const sendImageMessage = async (imageMessage) => {
    const DriverData = await getData("DriverData");
// const socket = getSocket();
console.log("Socket connected?=-=-=-=-", socket.connected);
    const newMessage = {
      senderId: DriverData._id,
      token: DriverData.verifytoken,
      receivername: item.firstname,
      receiverId: item._id,
      sendername: DriverData.firstname,
      tripid: "123456",
      type: "mainchat",
      senderimg: DriverData.driverimg,
      timestamp: Date.now(),
      attachment: imageMessage.image, // Include image data
    };
    socket.emit("private message", newMessage);
    // try {
    //   const res = await api.chat(newMessage);
    //   if (!res.data.success) {
    //     console.error("Failed to send message");
    //   }
    // } catch (err) {
    //   console.error("Error sending message:", err);
    // }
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
    const imageUri = currentMessage.image
      ? currentMessage.image
      : `${apiConstant.image}${currentMessage.attachment}`;

    if (imageUri) {
      return (
        <TouchableOpacity
          onPress={() => {
            setVisible(true);
            setImagee([{ url: imageUri }]);
          }}
          style={{ margin: 5 }}
        >
          <Image
            source={{ uri: imageUri }}
            style={{ width: 150, height: 150, borderRadius: 15 }}
            resizeMode="cover"
          />
        </TouchableOpacity>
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
            name: driver.name || "User", // Replace with actual user name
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
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TouchableOpacity onPress={OpenGallery} style={{ marginRight: -10 }}>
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
      <View style={{ height: 55, justifyContent: "center" }}>
        <InputToolbar
          {...props}
          containerStyle={{
            backgroundColor: Colors.darkgray,
            marginHorizontal: 20,
            borderRadius: 10,
            borderTopColor: "transparent",
          }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back onback={() => navigation.goBack()} title={item.firstname} />
      <View style={{ flex: 1 }}>
        {messages.length === 0 && (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text
              style={{
                fontSize: 18,
                color: Colors.textGray,
                fontFamily: Regular,
              }}
            >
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
          showAvatarForEveryMessage={true}
        />
      </View>
      <Modal visible={visible} transparent={true}>
        <ImageViewer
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
                <Text style={{ color: Colors.white, fontSize: 25 }}>
                  X
                </Text>
              </TouchableOpacity>
            </>
          )}
        />
      </Modal>
    </SafeAreaView>
  );
};

export default Message;
