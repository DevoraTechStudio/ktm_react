
// import React, { useState, useCallback, useEffect } from "react";
// import {
//   Bubble,
//   GiftedChat,
//   InputToolbar,
//   Send,
//   Time,
// } from "react-native-gifted-chat";
// import { IMAGES } from "../constant/images";
// import {
//   Image,
//   SafeAreaView,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import Header from "../componets/header";
// import { Regular } from "../constant/styles";
// import { Colors } from "../constant/colors";
// import { io } from "socket.io-client";
// import { getData } from "../utils/storeData";
// import api from "../api/apiCall";

// const Message = ({ route, navigation }) => {
//   const socket = io("http://18.118.188.212:3004");
//   const { item } = route.params;
//   // console.log('item',item);

//   const [messages, setMessages] = useState([]);
//   const [isConnected, setIsConnected] = useState(false);
//   const [base, setBase] = useState('');
//   useEffect(() => {
//     setMessages([
//       {
//         _id: 1,
//         text: "How many more times will it take?",
//         createdAt: new Date("2023-06-18T01:48:00"),
//         user: {
//           _id: 2,
//           name: "Zoe",
//           // avatar: IMAGES.user2,
//         },
//       },
//       {
//         _id: 2,
//         text: "Reached 87 Wern Ddu Lane",
//         createdAt: new Date("2023-06-18T01:50:00"),
//         user: {
//           _id: 2,
//           name: "Zoe",
//           // avatar: IMAGES.user2,
//         },
//       },
//       {
//         _id: 3,
//         text: "It will take about 2 hours",
//         createdAt: new Date("2023-06-18T01:50:00"),
//         user: {
//           _id: 1,
//           name: "React Native",
//           // avatar: IMAGES.user1,
//         },
//       },
//       {
//         _id: 4,
//         text: "How Are You Zoe!!!",
//         createdAt: new Date("2023-06-19T22:54:00"),
//         user: {
//           _id: 1,
//           name: "React Native",
//           // avatar: IMAGES.user1,
//         },
//       },
//       {
//         _id: 5,
//         text: "I Am Fine",
//         createdAt: new Date("2023-06-19T22:54:00"),
//         user: {
//           _id: 2,
//           name: "Zoe",
//           // avatar: IMAGES.user2,
//         },
//       },
//     ]);
//   }, []);

//   useEffect(() => {
//     const fetchDataAndHandleSocket = async () => {
//       try {
//         const DriverData = await getData("DriverData");

//         // Define the IDs for fetching chat history
//         const senderId = DriverData._id; // Replace with actual sender ID
//         const receiverId = item._id; // Replace with actual receiver ID
//         const tripId = '123456'; // Replace with actual trip ID

//         // Handle the socket events
//         const handleSocketEvents = () => {
//           socket.on("connect", () => {
//             console.log("Connected to server");
//             setIsConnected(true);
//             console.log("Emitting fetch history");
//             socket.emit("fetch history", { senderId, receiverId, tripid: tripId });
//           });

//           socket.on("disconnect", () => {
//             console.log("Disconnected from the server");
//             setIsConnected(false);
//           });

//           socket.on("connect_error", (error) => {
//             console.error("Connection error:", error.message);
//             setIsConnected(false);
//           });

//           socket.on("chat history", (chatHistory) => {
//             console.log("Chat history received:", chatHistory);
//             const filteredMessages = chatHistory.filter(
//               (chat) => chat.tripid === tripId && chat.type === "mainchat"
//             );

//             if (filteredMessages.length > 0) {
//               setMessages(filteredMessages); // Update state with filtered messages
//             } else {
//               console.log("No chat history found for this trip.");
//             }
//           });

//           socket.on("private message", (newMessage) => {
//             console.log("New message received:", newMessage);
//             setMessages((prevMessages) => [...prevMessages, newMessage]);
//           });

//           socket.on("chat history error", (error) => {
//             console.error("Error fetching chat history:", error.message);
//           });
//         };

//         // Set up socket events
//         handleSocketEvents();
//       } catch (error) {
//         console.error("Error in fetching data or setting up socket:", error.message);
//       }
//     };

//     // Call the async function
//     fetchDataAndHandleSocket();

//     // Clean up listeners on component unmount
//     return () => {
//       socket.off("connect");
//       socket.off("disconnect");
//       socket.off("connect_error");
//       socket.off("chat history");
//       socket.off("private message");
//       socket.off("chat history error");
//     };
//   }, []);



//   const onSend = useCallback((messages = []) => {
//     // Extract the text from the first message (since it can be an array)
//     const messageText = messages[0]?.text || '';

//     sendMessage(messageText); // Send the typed message
//     setMessages((previousMessages) =>
//       GiftedChat.append(previousMessages, messages)
//     );
//   }, []);

//   const sendMessage = async (messageText) => {
//     const DriverData = await getData("DriverData");

//     // Create the new message object with the actual typed message
//     const newMessage = {
//       senderId: DriverData._id,
//       token: DriverData.verifytoken,
//       receivername: item.firstname,
//       receiverId: item._id,
//       tripid: '123456',
//       message: messageText, // Use the passed messageText here
//       type: "mainchat",
//     };

//     socket.emit("private message", newMessage);

//     try {
//       const res = await api.chat(newMessage);
//       console.log(res.data, "API response");

//       if (!res.data.success) {
//         console.error("Failed to send message");
//       }
//     } catch (err) {
//       console.error("Error sending message:", err);
//     }
//   };
//   const renderBubble = (props) => {
//     return (
//       <Bubble
//         {...props}
//         wrapperStyle={{
//           right: {
//             // backgroundColor: 'transparent',
//             backgroundColor: Colors.white,
//           },
//           left: {
//             backgroundColor: "transparent",
//             // backgroundColor: '#F0F4FF',
//           },
//         }}
//         bottomContainerStyle={{
//           right: {
//             backgroundColor: Colors.white,
//             // backgroundColor:'pink',
//             // color:'pink'
//           },
//         }}
//         textStyle={{
//           right: {
//             color: "white",
//             backgroundColor: Colors.primary,
//             justifyContent: "center",
//             paddingVertical: 15,
//             paddingHorizontal: 20,
//             borderRadius: 15,
//             fontFamily: Regular,
//           },
//           left: {
//             color: Colors.black,
//             backgroundColor: "#F0F4FF",
//             justifyContent: "center",
//             paddingVertical: 15,
//             paddingHorizontal: 20,
//             fontFamily: Regular,
//             borderRadius: 15,
//           },
//         }}
//       />
//     );
//   };
//   const renderSend = (props) => {
//     return (
//       <View style={{ flexDirection: "row" }}>
//         <TouchableOpacity
//           onPress={() => {
//             // OpenGallary();
//           }}
//           style={{ marginRight: -5, marginTop: 4 }}
//         >
//           {/* <GalleryIcon /> */}
//         </TouchableOpacity>

//         <Send {...props}>
//           <View style={{ marginBottom: 15, marginRight: -10 }}>
//             <Image source={IMAGES.send} style={{ height: 30, width: 30 }} />
//           </View>
//         </Send>
//       </View>
//     );
//   };
//   const renderTime = (props) => {
//     //console.log(props);
//     return (
//       <Time
//         {...props}
//         timeTextStyle={{
//           left: {
//             color: Colors.textGray,
//             fontFamily: Regular,
//             fontSize: 11,
//           },
//           right: {
//             color: Colors.textGray,
//             fontFamily: Regular,
//             fontSize: 11,
//           },
//         }}
//       />
//     );
//   };
//   const MessengerBarContainer = (props) => {
//     return (
//       <InputToolbar
//         {...props}
//         containerStyle={{
//           backgroundColor: Colors.darkgray,
//           alignContent: "center",
//           justifyContent: "center",
//           borderWidth: 0,
//           paddingTop: 6,
//           marginHorizontal: 20,
//           borderRadius: 10,
//           borderTopColor: "transparent",
//           bottom: 5,
//         }}
//       />
//     );
//   };
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//       <Header
//         back
//         onback={() => navigation.navigate("Chat")}
//         title={item.firstname}
//       />
//       <GiftedChat
//         messages={messages}
//         onSend={(messages) => {
//           onSend(messages), console.log('messages=-=--==-', messages);
//         }}
//         user={{
//           _id: 1,
//         }}
//         renderBubble={renderBubble}
//         alwaysShowSend={true}
//         renderSend={renderSend}
//         renderInputToolbar={(props) => MessengerBarContainer(props)}
//         scrollToBottom
//         scrollToBottomStyle={{ backgroundColor: Colors.litegray }}
//         scrollToBottomComponent={() => {
//           return (
//             <View>
//               <Text style={{ color: Colors.secendory, fontSize: 24 }}>▼</Text>
//             </View>
//           );
//         }}
//         renderAvatar={() => null}
//         showAvatarForEveryMessage={true}
//         // renderChatFooter={renderChatFooter}
//         renderTime={renderTime}
//         textInputStyle={{ color: "#000" }}
//       />
//     </SafeAreaView>
//   );
// };
// export default Message;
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
        const senderId = DriverData._id; // Replace with actual sender ID
        const receiverId = item._id; // Replace with actual receiver ID
        const tripId = "123456"; // Replace with actual trip ID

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
            console.log("Chat history received:", chatHistory);

            const filteredMessages = chatHistory
              .filter((chat) =>
                chat.type === "mainchat" &&
                ((chat.senderId === senderId && chat.receiverId === receiverId) ||
                  (chat.senderId === receiverId && chat.receiverId === senderId))
              )
              .map((chat) => ({
                _id: chat._id || Math.random().toString(36).substring(7), // Fallback ID
                text: chat.message,
                createdAt: new Date(chat.timestamp), // Ensure timestamp is in Date format
                user: {
                  _id: chat.senderId,
                  name: chat.sendername,
                  // Uncomment if sender image is needed
                  // avatar: chat.senderimg ? `${BASE_URL}/images/${chat.senderimg}` : null,
                },
              }))
              .reverse(); // Reverse to show the latest messages at the bottom

            // Set messages only if filteredMessages is not empty
            if (filteredMessages.length > 0) {
              setMessages(filteredMessages);
            } else {
              console.log("No messages found for this trip.");
            }
          });

          socket.on("private message", (newMessage) => {
            console.log("New message received:", newMessage);
            const formattedMessage = {
              _id: newMessage._id || Math.random().toString(36).substring(7),
              text: newMessage.message,
              createdAt: new Date(newMessage.timestamp),
              user: {
                _id: newMessage.senderId,
                name: newMessage.sendername,
                avatar: null,
              },
            };

            // Add new message at the beginning for received messages
            setMessages((prevMessages) => [formattedMessage, ...prevMessages]);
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

  const onSend = useCallback((messages = []) => {
    const messageText = messages[0]?.text || "";
    sendMessage(messageText);
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, messages)
    );
  }, []);

  const dataaaaaaset = async () => {

    const DriverData = await getData("DriverData");
    setDriver(DriverData)
  }

  const sendMessage = async (messageText) => {
    const DriverData = await getData("DriverData");

    const newMessage = {
      senderId: DriverData._id,
      token: DriverData.verifytoken,
      receivername: item.firstname,
      receiverId: item._id,
      tripid: "123456",
      message: messageText,
      type: "mainchat",
      senderimg: DriverData.driverimg,
      timestamp: Date.now()
    };

    socket.emit("private message", newMessage);

    try {
      const res = await api.chat(newMessage);
      if (!res.data.success) {
        console.error("Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err);
    }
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
            // paddingVertical: 5,
            // paddingHorizontal: 20,
            borderRadius: 15,
            fontFamily: Regular,
          },
        }}
      />
    );
  };
  const OpenGallery = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
      // selectionLimit: 1

    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        setBase(response.assets[0].base64);
      }
    });
  };
  const renderSend = (props) => {
    return (
      <View style={{ flexDirection: "row",justifyContent:'center',alignItems:'center' }}>
        <TouchableOpacity >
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
        // onback={() => navigation.navigate("Chat")}
        title={item.firstname}
      />
      {/* <GiftedChat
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
        textInputStyle={{ color: "#000" }}
      /> */}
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
          textInputStyle={{ color: "#000" }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Message;
