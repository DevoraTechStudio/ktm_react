// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import Home from "../screens/home";
// import Profile from "../screens/profile";
// import { Image, Text } from "react-native";
// import { Medium, Regular } from "../constant/styles";
// import { Colors } from "../constant/colors";
// import { IMAGES } from "../constant/images";
// import Notification from "../screens/notification";
// import Setting from "../screens/setting";

// const Tab = createBottomTabNavigator();
// export const BottamScreens = () => {
//   const Icon = (props) => {
//     const { img, focused } = props;
//     return (
//       <>
//         <Image
//           source={img}
//           style={{
//             height: 22,
//             width: 22,
//             tintColor: focused ? Colors.primary : Colors.black,
//             position: "absolute",
//             bottom: 0,
//           }}
//           resizeMode="contain"
//         /></>
//     );
//   };
//   const Title = (props) => {
//     const { title, focused } = props;
//     return (

//       <Text
//         style={{
//           fontSize: 13,
//           color: focused ? Colors.primary : Colors.black,
//           // fontWeight: focused ? "600" : "normal",
//           fontFamily: Medium,
//           marginTop: 3
//         }}
//       >
//         {title}
//       </Text>
//     );
//   };
//   return (
//     <Tab.Navigator
//       initialRouteName=""

//       sceneContainerStyle={{}}
//       screenOptions={{
//         // tabBarBackground:Colors.red,
//         // tabBarBadge:{()=>{\}},
//         tabBarStyle: {},
//         headerShown: false,
//       }}
//     >
//       <Tab.Screen
//         options={{
//           tabBarLabel: ({ focused }) => (
//             <Title title={"Home"} focused={focused} />
//           ),
//           tabBarIcon: ({ focused, color, size }) => (
//             <>
//               <Icon img={IMAGES.home} focused={focused} />
//             </>
//           ),
//         }}
//         name="Home"
//         component={Home}
//       />
//       <Tab.Screen
//         options={{
//           tabBarLabel: ({ focused }) => (
//             <Title title={"Notification"} focused={focused} />
//           ),
//           tabBarIcon: ({ focused, color, size }) => (
//             <>
//               <Icon img={IMAGES.notification} focused={focused} />
//             </>
//           ),
//         }}
//         name="Notification"
//         component={Notification}
//       />
//       <Tab.Screen
//         options={{
//           tabBarLabel: ({ focused }) => (
//             <Title title={"Setting"} focused={focused} />
//           ),
//           tabBarIcon: ({ focused, color, size }) => (
//             <>
//               <Icon img={IMAGES.setting} focused={focused} />
//             </>
//           ),
//         }}
//         name="Setting"
//         component={Setting}
//       />
//       <Tab.Screen
//         options={{
//           tabBarLabel: ({ focused }) => (
//             <Title title={"Profile"} focused={focused} />
//           ),
//           tabBarIcon: ({ focused, color, size }) => (
//             <>
//               <Icon img={IMAGES.profile} focused={focused} />
//             </>
//           ),
//         }}
//         name="Profile"
//         component={Profile}
//       />
//     </Tab.Navigator>
//   );
// };
