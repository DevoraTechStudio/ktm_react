import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Alert,
  TextInput,
  Platform,
  PermissionsAndroid,
  BackHandler,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { IMAGES } from "../constant/images";
import { Medium, Regular, bottamText } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import CustomButton from "../componets/button";
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from "react-native-responsive-screen";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../api/apiCall";
import { storeData } from "../utils/storeData";
import Loader from "../componets/loder";
import axios from "axios";
import apiConstant from "../api/apiConstant";
import messaging from '@react-native-firebase/messaging';
import { useFocusEffect } from "@react-navigation/native";
const { height } = Dimensions.get("window");

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loding, setloding] = useState(false);
  const [token, setToken] = useState("");
  const handleBackPress = useCallback(() => {
    Alert.alert("Hold on!", "Are you sure you want to exit?", [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      { text: "YES", onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  }, []);

  useFocusEffect(
    useCallback(() => {
      BackHandler.addEventListener("hardwareBackPress", handleBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", handleBackPress);
      };
    }, [handleBackPress])
  );
  const requestNotificationPermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          {
            title: "Notification Permission",
            message:
              "This app needs access to notifications to show updates and alerts.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("Notification permission granted");
        } else {
          console.log("Notification permission denied");
          Alert.alert(
            "Permission Denied",
            "You won't receive notifications without enabling this permission."
          );
        }
      } catch (err) {
        console.warn('Error requesting notification permission:', err);
      }
    }
  };
  // Request permission and get the FCM token
  const getFCMToken = async () => {
    try {
      // Request permission to show notifications (iOS)
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Notification permission granted.');

        // Register device for remote messages (iOS)
        await messaging().registerDeviceForRemoteMessages();

        // Get the FCM token
        const token = await messaging().getToken();
        setToken(token);
        console.log('FCM Token:', token);
        return token;
      } else {
        console.log('Notification permission denied.');
        Alert.alert('Permission Denied', 'Notification permission is required to receive notifications.');
      }
    } catch (error) {
      console.error('Error fetching FCM token:', error);
    }
  };
  useEffect(() => {
    // Handle permission request and FCM token fetching
    const initNotificationSetup = async () => {
      await requestNotificationPermission(); // Android-specific permission
      await getFCMToken(); // Fetch FCM token
    };

    initNotificationSetup();
  }, []);
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
  const validatePassword = (password) => {
    return password.length >= 1;
  };
  const handleLogin = () => {
    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!validatePassword(password)) {
      setPasswordError("Please Enter Password");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      handleLoginApi();
      // navigation.navigate("DrawerScreen");
      // navigation.navigate("Home");
    }
  };
  const handleLoginApi = async () => {
    setloding(true);
    // const requestData = new FormData();
    // requestData.append("email", email);
    // requestData.append("password", password);
    const requestData = { email: email, password: password, fcmtoken:token };
    axios({
      method: "post",
      url: apiConstant.login,
      data: requestData,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
    })
      .then((res) => {
        console.log("loginnnnn", res.data);
   
        if (res.data.success) {
          setloding(false);
          console.log("successssssss",res.data.totleincome);
          // navigation.navigate("DrawerScreen");
         const DriverData = {
            ...res.data.driver,
            "totalincome": res.data.totleincome
          };
          // console.log('DriverDataDriverData==',DriverData);
          
          storeData("DriverData", DriverData);
          // storeData("DriverData", res.data.driver);
          navigation.navigate("DrawerScreen");
        } else {
          console.log("loginfalsennnn");
          setloding(false);
          Alert.alert(res.data.message);
        }
      })
      .catch((err) => {
        setloding(false);
        console.log("errorrrrrr", err);
      });
  };
  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={"dark-content"}
      />
      {loding && <Loader />}
      <KeyboardAwareScrollView
        bounces={false}
        // enableOnAndroid
        extraScrollHeight={35}
        keyboardShouldPersistTaps="handled"
        style={styles.subContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={IMAGES.login}
          style={{
            height: height <= 700 ? "55%" : "55%",
            width: "100%",
            resizeMode: "stretch",
          }}
        />
        <Input
          value={email}
          onChangeText={(txt) => {
            setEmail(txt);
            setEmailError("");
          }}
          title={"E-mail"}
          placeholder="Enter Email"
          error={emailError}
          keyboardType="email-address"
          secureTextEntry={false}
          autoComplete="off"
        />
        <Input
          value={password}
          onChangeText={(txt) => {
            setPassword(txt);
            setPasswordError("");
          }}
          title={"Password"}
          placeholder="Enter password"
          secureTextEntry={!show}
          rightIcon={!show ? IMAGES.eyeoff : IMAGES.eye}
          onPress={() => setShow(!show)}
          color={Colors.black}
          error={passwordError}
          autoComplete="off"
        />
        {/* <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="username"  // For iOS, helps prevent autofill
        autoCompleteType="off"      // For Android, prevent autofill
        importantForAutofill="no"   // Ensure Android autofill is off
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="password"  // iOS fix for preventing autofill
        autoCompleteType="off"      // Android-specific fix for autofill
        importantForAutofill="no"   // Android-specific fix
      /> */}
        <Text
          onPress={() => navigation.navigate("EmailVerification")}
          style={styles.Forgot}
        >
          Forgot Password?
        </Text>
        <View style={styles.dis}>
          <CustomButton
            onPress={handleLogin}
            title={"Log In"}
            width={widthPercentageToDP("85")}
          />
        </View>
        <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  subContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  Forgot: {
    marginHorizontal: 24,
    alignSelf: "flex-end",
    marginTop: 2,
    fontFamily: Medium,
    fontSize: RFValue(14),
    color: Colors.black,
  },
  dis: {
    position: "absolute",
    bottom: RFValue(40),
    alignSelf: "center",
  },
});
