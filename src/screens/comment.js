// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
// } from "react-native";
// // import Header from '../components/header';
// import { Colors } from "../constant/colors";
// import { IMAGES } from "../constant/images";
// import { Medium, Regular } from "../constant/styles";
// import { io } from "socket.io-client";
// import api from "../api/apiCall";
// import { launchImageLibrary } from "react-native-image-picker";
// // import Icon from 'react-native-vector-icons/FontAwesome';

// const comments = [
//   {
//     id: "1",
//     name: "Mathilde Langevin",
//     daysAgo: "4 days ago",
//     message: "Look... I feel like I'm running out of ways to explain.",
//   },
//   {
//     id: "2",
//     name: "Valentina Giarre",
//     daysAgo: "4 days ago",
//     message: "Look... I feel like I'm running out of ways to explain.",
//   },
//   {
//     id: "3",
//     name: "Patrick Echers",
//     daysAgo: "5 days ago",
//     message:
//       "Look... I feel like I'm running out of ways to explain this to you but once more, I shall try. This fly is a major problem for us. It will ruin our batch, and we need to destroy it and every trace of it, so we can cook.",
//   },
// ];

// const CommentScreen = ({ route }) => {
//   const { itemData } = route.params;
//   const [msg, setmsg] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [isConnected, setIsConnected] = useState(false);
//   const [base, setBase] = useState('');
//   const socket = io("http://3.144.221.56:3004");

//   useEffect(() => {
//     // Define the IDs you'll use for fetching chat history
//     const senderId = itemData.drivername._id; // Replace with actual sender ID
//     const receiverId = "66eeadb204b1388163091456"; // Replace with actual receiver ID
//     const tripId = itemData._id; // Replace with actual trip ID
//     // const tripId = '66dacfe1245db50e1952aec2'; // Replace with actual trip ID

//     const handleSocketEvents = () => {
//       socket.on("connect", () => {
//         console.log("Connected to server");
//         setIsConnected(true);
//         console.log("Emitting fetch history");
//         socket.emit("fetch history", { senderId, receiverId, tripid: tripId });
//       });

//       socket.on("disconnect", () => {
//         console.log("Disconnected from the server");
//         setIsConnected(false);
//       });

//       socket.on("connect_error", (error) => {
//         console.error("Connection error:", error.message);
//         setIsConnected(false);
//       });

//       socket.on("chat history", (chatHistory) => {
//         console.log("Chat history received:", chatHistory);
//         const filteredMessages = chatHistory.filter(
//           (chat) => chat.tripid === tripId && chat.type === "commentchat"
//         );

//         if (filteredMessages.length > 0) {
//           setMessages(filteredMessages); // Update state with filtered messages
//         } else {
//           console.log("No chat history found for this trip.");
//         }
//       });

//       socket.on("private message", (newMessage) => {
//         console.log("New message received:", newMessage);
//         setMessages((prevMessages) => [...prevMessages, newMessage]);
//       });

//       socket.on("chat history error", (error) => {
//         console.error("Error fetching chat history:", error.message);
//       });
//     };

//     // Set up the socket events
//     handleSocketEvents();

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

//   const sendMessage = async () => {
//     const newMessage = {
//       senderId: itemData.drivername._id,
//       sendername: itemData.drivername.firstname,
//       receivername: "Sanjay",
//       receiverId: "66eeadb204b1388163091456",
//       tripid: itemData._id,
//       message: msg,
//       type: "commentchat",
//       attachment: `data:image/png;base64,${base}`,
//     };

//     if (msg) {
//       socket.emit("private message", newMessage);
//       setmsg("");

//       try {
//         const res = await api.chat(newMessage);
//         console.log(res.data, "API response");

//         if (!res.data.success) {
//           console.error("Failed to send message");
//         }
//       } catch (err) {
//         console.error("Error sending message:", err);
//       }
//     }
//   };
//   const OpenGallery = () => {
//     const options = {
//       title: "Image Picker",
//       mediaType: "photo",
//       quality: 0.5,
//       includeBase64: true,
//       // selectionLimit: 1

//     };
//     launchImageLibrary(options, (response) => {
//       if (!response.didCancel && response.assets) {
//         setBase(response.assets[0].base64);
//       }
//     });
//   };
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//       {/* <Header
//         back
//         title={"Comments"}
//       /> */}
//       <View style={styles.container}>
//         {/* <Text
//           style={{
//             marginTop: 10,
//             fontFamily: Medium,
//             fontSize: 15,
//             color: Colors.gray7,
//           }}
//         >
//           125 Comments
//         </Text> */}
//         <FlatList
//           // showsVerticalScrollIndicator={false}
//           data={messages}
//           keyExtractor={(item) => item.id}
//           contentContainerStyle={{ paddingHorizontal: 24 }}
//           renderItem={({ item, index }) => (
//             <View>
//               <View style={styles.comment}>
//                 {/* <Image style={styles.avatar} source={IMAGES.user} /> */}
//                 <View style={styles.commentContent}>
//                   {/* <View style={styles.commentHeader}> */}
//                   <View
//                     style={{
//                       flexDirection: "row",
//                       justifyContent: "space-between",
//                       width: "100%",
//                     }}
//                   >
//                     <Text style={styles.commentName}>{item.sendername}</Text>
//                     <Text style={styles.commentDaysAgo}>
//                       {new Date().toLocaleTimeString([], {
//                         hour: "2-digit",
//                         minute: "2-digit",
//                         hour12: true,
//                       })}
//                     </Text>
//                     {/* <Image
//                               style={{
//                                 height: 20,
//                                 width: 20,
//                                 position: "absolute",
//                                 position: "absolute",
//                                 left: 230,
//                                 top: 10,
//                               }}
//                               source={IMAGES.leftarrow}
//                             /> */}
//                   </View>

//                   {/* </View> */}
//                 </View>
//               </View>
//               <View style={[styles.commentView]}>
//                 <Text style={styles.commentText}>{item.message}</Text>
//               </View>
//             </View>
//           )}
//         />
//         <View></View>
//         <View style={styles.inputContainer}>
//           <View
//             style={{
//               borderRadius: 4,
//               borderWidth: 1,
//               borderColor: "#ddd",
//               paddingHorizontal: 10,
//               height: 40,
//               // flex: 1,
//               flexDirection: "row",
//               alignItems: "center",
//               width: '82%',
//               marginRight: 10
//             }}
//           >
//             <TouchableOpacity onPress={OpenGallery}>
//               <Image source={IMAGES.pin} style={{ height: 25, width: 25 }} />
//             </TouchableOpacity>
//             <TextInput
//               value={msg}
//               onChangeText={(txt) => setmsg(txt)}
//               style={styles.textInput}
//               placeholderTextColor={Colors.gray1}
//               placeholder="Type message..."
//             />
//           </View>
//           <TouchableOpacity onPress={sendMessage}>
//             <Image source={IMAGES.send} style={{ height: 40, width: 40 }} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default CommentScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.white,
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 16,
//   },
//   backButton: {
//     marginRight: 16,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   comment: {
//     flexDirection: "row",
//     marginBottom: 10,
//     marginTop: 10,
//   },
//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     marginRight: 16,
//   },
//   commentContent: {
//     // flex: 1,
//   },
//   commentHeader: {
//     marginBottom: 4,
//   },
//   commentName: {
//     fontFamily: Medium,
//     fontSize: 14,
//     color: Colors.black,
//   },
//   commentDaysAgo: {
//     fontFamily: Regular,
//     fontSize: 14,
//     color: Colors.gray7,
//   },
//   commentText: {
//     fontFamily: Regular,
//     fontSize: 13,
//     color: Colors.gray7,
//     // width: 300
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 8, alignSelf: 'center'
//   },
//   textInput: {
//     flex: 1,
//     // borderRadius: 4,
//     // borderWidth: 1,
//     // borderColor: "#ddd",
//     // paddingHorizontal: 20,
//     // height: 40,
//     marginLeft: 15,
//     fontFamily: Regular,
//     color: Colors.black,
//     // backgroundColor: "red",
//   },
//   sendButton: {
//     backgroundColor: "#007bff",
//     padding: 10,
//     borderRadius: 50,
//   },
//   commentView: {
//     borderBottomWidth: 1,
//     paddingBottom: 15,
//     borderBottomColor: Colors.border,
//   },
//   comment2: {
//     // marginBottom: 16,
//     // marginTop: 15
//   },
// });
// // // App.js

// // // const SOCKET_URL = 'https://ktm-logistics.com';
// // import React, { useEffect, useState } from 'react';
// // import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
// // import io from 'socket.io-client';

// // const SOCKET_URL = 'wss://ktm-logistics.com';  // Ensure the correct WebSocket URL

// // const ChatApp = () => {
// //   const [socket, setSocket] = useState(null);
// //   const [message, setMessage] = useState('');
// //   const [receivedMessages, setReceivedMessages] = useState([]);

// //   useEffect(() => {
// //     // Initialize socket connection
// //     const newSocket = io(SOCKET_URL, {
// //       transports: ['websocket'], // Force WebSocket connection
// //       path: '/chat',             // Use the correct path based on your server configuration
// //     });

// //     // On successful connection
// //     newSocket.on('connect', () => {
// //       console.log('Connected to Socket.io server');
// //     });

// //     // Handle connection errors
// //     newSocket.on('connect_error', (err) => {
// //       console.error('Connection error:', err);
// //     });

// //     // Listen for incoming messages
// //     newSocket.on('newMessage', (data) => {
// //       console.log('Received message:', data);
// //       setReceivedMessages((prevMessages) => [...prevMessages, data]);
// //     });

// //     // On disconnection
// //     newSocket.on('disconnect', () => {
// //       console.log('Disconnected from server');
// //     });

// //     // Cleanup on component unmount
// //     setSocket(newSocket);
// //     return () => {
// //       newSocket.disconnect();
// //     };
// //   }, []);

// //   // Function to send a message
// //   const sendMessage = () => {
// //     if (socket && message.trim()) {
// //       socket.emit('sendMessage', { text: message });
// //       setMessage('');
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.header}>Socket.io Chat</Text>

// //       <View style={styles.messageContainer}>
// //         {receivedMessages.map((msg, index) => (
// //           <Text key={index} style={styles.messageText}>
// //             {msg.text}
// //           </Text>
// //         ))}
// //       </View>

// //       <TextInput
// //         style={styles.input}
// //         placeholder="Type your message here"
// //         value={message}
// //         onChangeText={setMessage}
// //       />
// //       <Button title="Send Message" onPress={sendMessage} />
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     padding: 20,
// //     backgroundColor: '#fff',
// //   },
// //   header: {
// //     fontSize: 24,
// //     fontWeight: 'bold',
// //     marginBottom: 20,
// //     textAlign: 'center',
// //   },
// //   messageContainer: {
// //     flex: 1,
// //     marginBottom: 20,
// //   },
// //   messageText: {
// //     fontSize: 16,
// //     marginVertical: 5,
// //     backgroundColor: '#f1f1f1',
// //     padding: 10,
// //     borderRadius: 5,
// //   },
// //   input: {
// //     height: 40,
// //     borderColor: 'gray',
// //     borderWidth: 1,
// //     marginBottom: 10,
// //     paddingHorizontal: 10,
// //     borderRadius: 5,
// //   },
// // });

// // export default ChatApp;
// // App.js
// // import React, { useEffect, useState } from 'react';
// // import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
// // import io from 'socket.io-client';
// // // import socket from './socket';
// // // import socket from './socket'; // Adjust the path to where you saved your socket.js file

// // const App = () => {
// //   const [message, setMessage] = useState('');
// //   const [messages, setMessages] = useState([]);
// //   const [isConnected, setIsConnected] = useState(false);

// //   const socket = io('https://416f-163-53-179-228.ngrok-free.app/'); // Replace with your server address
// //   useEffect(() => {

// //     socket.on('connect', () => {
// //       console.log('Connected to server===========');
// //     });

// //     socket.on('message', (data) => {
// //       console.log('Received message:', data);
// //     });
// //     // Listen for successful connection
// //     socket.on('connect', () => {
// //       console.log('Connected to the server');
// //       setIsConnected(true);
// //     });

// //     // Listen for disconnection
// //     socket.on('disconnect', () => {
// //       console.log('Disconnected from the server');
// //       setIsConnected(false);
// //     });

// //     // Listen for connection errors
// //     socket.on('connect_error', (error) => {
// //       console.error('Connection error:', error.message);
// //       setIsConnected(false);
// //     });

// //     // Listen for incoming messages from the server
// //     socket.on('message', (msg) => {
// //       setMessages((prevMessages) => [...prevMessages, msg]);
// //     });

// //     // Clean up when the component unmounts
// //     return () => {
// //       socket.off('connect');
// //       socket.off('disconnect');
// //       socket.off('connect_error');
// //       socket.off('message');
// //     };
// //   }, []);

// //   // Send message to server
// //   const sendMessage = () => {
// //     if (message.trim()) {
// //       console.log("Private message received:", message);

// //       socket.emit('private message', message); // Emit message to the server
// //       // setMessage(''); // Clear input after sending
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text>{isConnected ? 'Connected to the server' : 'Not Connected'}</Text>

// //       <View style={styles.messagesContainer}>
// //         {messages.map((msg, index) => (
// //           <Text key={index} style={styles.message}>{msg}</Text>
// //         ))}
// //       </View>

// //       <TextInput
// //         style={styles.input}
// //         value={message}
// //         onChangeText={setMessage}
// //         placeholder="Type a message"
// //       />
// //       <Button title="Send Message" onPress={sendMessage} />
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 16,
// //     justifyContent: 'center',
// //   },
// //   messagesContainer: {
// //     flex: 1,
// //     marginTop: 20,
// //   },
// //   message: {
// //     padding: 8,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#ccc',
// //   },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: '#ccc',
// //     padding: 8,
// //     marginVertical: 10,
// //   },
// // });

// // export default App;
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
  console.log('itemDataitemData', itemData);
  const [visible, setVisible] = React.useState(false);
  const [imagee, setImagee] = React.useState([(url = "")]);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [base, setBase] = useState('');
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
              hour: '2-digit',
              minute: '2-digit',
              // hour12: false, // If you want a 24-hour format, set this to false. For 12-hour format, set it to true.
            })}
          </Text>
        </View>
        {item.message && <Text style={styles.commentText}>{item.message}</Text>}
        {item.attachment && (
          <TouchableOpacity
            onPress={() => {
              setVisible(true);
              setImagee([{ url:`${apiConstant.image}${item.attachment}` }]);
              
            }}
          >
            <Image
              source={{ uri: `${apiConstant.image}${item.attachment}` }}
              style={styles.image}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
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
      </View>
    );
  };

  return (
    <KeyboardAwareScrollView
      bounces={false}
      // enableOnAndroid
      // extraScrollHeight={35}
      keyboardShouldPersistTaps="handled"
      style={styles.subContainer}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
        <View style={styles.container}>
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 24 }}
            renderItem={renderMessage}
          />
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
        </View>
      </SafeAreaView>
    </KeyboardAwareScrollView>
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
    marginTop: 10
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
    alignSelf: 'center',
  },
  textInput: {
    flex: 1,
    marginLeft: 15,
    fontFamily: Regular,
    color: Colors.black,
  },
});
