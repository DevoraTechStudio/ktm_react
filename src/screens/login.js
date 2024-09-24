import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Platform,
  ScrollView,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import React, { useState } from "react";
import { IMAGES } from "../constant/images";
import { Medium, bottamText } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import CustomButton from "../componets/button";
import { widthPercentageToDP } from "react-native-responsive-screen";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../api/apiCall";
import { storeData } from "../utils/storeData";
import Loader from "../componets/loder";
import axios from "axios";
import apiConstant from "../api/apiConstant";


const { width, height } = Dimensions.get("window");

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(true);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loding, setloding] = useState(false);

  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
  const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );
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
    const requestData = { email: email, password: password };
    axios({
      method: "post",
      url: apiConstant.login,
      data: requestData,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      },
    })
      .then((res) => {
        console.log("loginnnnn", res.data.success);
        setloding(false);
        if (res.data.success) {
          console.log("successssssss");
          navigation.navigate("DrawerScreen");
          storeData("DriverData", res.data.driver);
          // navigation.navigate("DrawerScreen");
        }else{
          console.log("loginfalsennnn");
          setloding(false);
          Alert.alert(res.data.message);
        }
      })
      .catch((err) => {
        setloding(false);
        console.log("errorrrrrr", err)
      });
  };

  // const handleLoginApi = async () => {
  //   setloding(true);
  //    const requestData = { email: email, password: password };

  //   // const requestData = new FormData();
  //   // requestData.append("email", email);
  //   // requestData.append("password", password);
  //   try {
  //     // const res = await axios.post(apiConstant.login, requestData);
  //     const res = await axios.post("https://13.59.68.22/driverlogin", requestData);
  //     console.log(res.data, "@@@@@@@@@@@@", requestData);
  //     if (res.data.success) {
  //       setloding(false);
  //       navigation.navigate("DrawerScreen");
  //       await storeData("DriverData", res.data.driver);
  //     } else {
  //       setloding(false);
  //       Alert.alert(res.data.message);
  //     }
  //   } catch (err) {
  //     setloding(false);
  //     console.log("error", err);

  //     if (axios.isAxiosError(err)) {
  //       Alert.alert("Please check your internet connection.");
  //     } else {
  //       Alert.alert("An unexpected error occurred.");
  //     }
  //   }
  // };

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
            // marginTop: height <= 700 ? -60 : 0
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
          keyboardType='email-address'
        />
        <Input
          value={password}
          onChangeText={(txt) => {
            setPassword(txt);
            setPasswordError("");
          }}
          title={"Password"}
          placeholder="Enter password"
          secureTextEntry={show}
          rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
          onPress={() => setShow(!show)}
          color={Colors.black}
          error={passwordError}
        />

        <Text
          onPress={() => navigation.navigate("EmailVerification")}
          style={{
            marginHorizontal: 24,
            alignSelf: "flex-end",
            marginTop: 2,
            fontFamily: Medium,
            fontSize: RFValue(14),
            color: Colors.black,
          }}
        >
          Forgot Password?
        </Text>
        <View
          style={{
            position: "absolute",
            bottom: RFValue(40),
            alignSelf: "center",
          }}
        >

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
    // paddingHorizontal: 16,
  },
  scrollContent: {
    flexGrow: 1,
    // justifyContent: 'center',
  },
});
