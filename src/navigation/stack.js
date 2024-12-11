// In App.js in a new project

import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Splash from "../screens/splash";
import Started from "../screens/started";
import Login from "../screens/login";
import EmailVerification from "../screens/emailVerification";
import Otp from "../screens/otp";
import Password from "../screens/password";
import Home from "../screens/home";
import UploadLicence from "../screens/uploadLicence";
import EditProfile from "../screens/editProfile";
import DrawerScreen from "./drawer";
import Setting from "../screens/setting";
import Notification from "../screens/notification";
import Profile from "../screens/profile";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import LeaveForm from "../screens/leaveForm";
import OdometerMiles from "../screens/odometerMiles";
import Details from "../screens/details";
import Proof from "../screens/proof";
import Expense from "../screens/expense";
import Comment from "../screens/comment";
import Stop from "../screens/stop";
import Order from "../screens/order";
import proofdelivery from "../screens/proofdelivery";
import TripDetails from "../screens/tripDetails";
import ProofDelivery from "../screens/proofdelivery";
import nextStop from "../screens/nextStop";
import NextStop from "../screens/nextStop";
import Drivers from "../screens/drivers";
import Chat from "../screens/chat";
import Auth from "../screens/auth";
import Message from "../screens/message";
// import ProofDelivery from '../screens/proofdelivery';
import messaging from '@react-native-firebase/messaging';
import { Alert } from "react-native";
import Tracking from "../screens/test";
import TripDetailsTab from "../screens/tripDetailsTab";
import PreeMap from "../screens/preeMap";
const Stack = createNativeStackNavigator();

const screens = () => {


  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
    // You can process the message here, such as displaying a notification
    // Or perform actions based on the message
  });

  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('Foreground message received!', remoteMessage);
      // Alert.alert('New FCM Message!', JSON.stringify(remoteMessage));
    });

    return unsubscribe;
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          // initialRouteName="Tracking"
          initialRouteName="Auth"
          screenOptions={{ headerShown: false, }}
        >
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="Tracking" component={Tracking} />
          <Stack.Screen name="Auth" component={Auth} />
          <Stack.Screen name="Started" component={Started} />
          <Stack.Screen name="Login" component={Login} options={{ gestureEnabled: false }} />
          <Stack.Screen
            name="EmailVerification"
            component={EmailVerification}
          />
          <Stack.Screen name="Otp" component={Otp} />
          <Stack.Screen name="Password" component={Password} />
          {/* <Stack.Screen name="BottamScreens" component={BottamScreens} /> */}
          <Stack.Screen name="UploadLicence" component={UploadLicence} />
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="DrawerScreen" component={DrawerScreen} options={{ gestureEnabled: false }} />
          <Stack.Screen name="NextStop" component={NextStop} />
          {/* <Stack.Screen name="Home" component={Home} /> */}
          <Stack.Screen name="Setting" component={Setting} />
          <Stack.Screen name="Profile" component={Profile} />
          <Stack.Screen name="LeaveForm" component={LeaveForm} />
          <Stack.Screen name="OdometerMiles" component={OdometerMiles} />
          <Stack.Screen name="Details" component={Details} />
          <Stack.Screen name="ProofDelivery" component={ProofDelivery} />
          <Stack.Screen name="Proof" component={Proof} />
          <Stack.Screen name="Expense" component={Expense} />
          <Stack.Screen name="Comment" component={Comment} />
          {/* <Stack.Screen name="Stop" component={Stop} /> */}
          <Stack.Screen name="Order" component={Order} />
          <Stack.Screen name="TripDetailsTab" component={TripDetailsTab} />
          <Stack.Screen name="TripDetails" component={TripDetails} />
          <Stack.Screen name="Chat" component={Chat} />
          <Stack.Screen name="Message" component={Message} />
          <Stack.Screen name="PreeMap" component={PreeMap} />
          {/* <Stack.Screen name="Drivers" component={Drivers} /> */}
          {/* <Stack.Screen name="ProofDelivery" component={ProofDelivery} /> */}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default screens;
