// import React, { useState } from 'react';
// import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import { Colors } from '../constant/colors';
// import { bottamText, dis, title } from '../constant/styles';
// import { IMAGES } from '../constant/images';
// import Header from '../componets/header';
// import Input from '../componets/input';
// import CustomButton from '../componets/button';

// const Password = ({ navigation, route }) => {
//     const { mail } = route.params;
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const [showPassword, setShowPassword] = useState(true);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(true);
//     const [passwordError, setPasswordError] = useState("");
//     const [confirmPasswordError, setConfirmPasswordError] = useState("");

//     const validatePassword = () => {
//         if (password.length < 6) {
//             setPasswordError("Password must be at least 6 characters long.");
//             return false;
//         } else {
//             setPasswordError("");
//             return true;
//         }
//     }

//     const validateConfirmPassword = () => {
//         if (confirmPassword !== password) {
//             setConfirmPasswordError("Passwords do not match.");
//             return false;
//         } else {
//             setConfirmPasswordError("");
//             return true;
//         }
//     }

//     const onSavePressed = () => {
//         const isPasswordValid = validatePassword();
//         const isConfirmPasswordValid = validateConfirmPassword();

//         if (isPasswordValid && isConfirmPasswordValid) {
//             navigation.navigate("Login");
//         }
//     }

//     return (
//         <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//             <Header back title={"New Password"} />
//             <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
//                 <Text style={styles.title}>Enter new password</Text>
//                 <Text style={styles.dis}>You are changing password on{'\n'}<Text style={{ color: Colors.black }}>{mail}</Text></Text>
//             </View>
//             <Input
//                 value={password}
//                 onChangeText={(text) =>{ setPassword(text),setPasswordError('')}}
//                 title={"Password"}
//                 placeholder="Password"
//                 secureTextEntry={showPassword}
//                 rightIcon={showPassword ? IMAGES.eyeoff : IMAGES.eye}
//                 onPress={() => setShowPassword(!showPassword)}
//                 color={Colors.black}
//             />
//             {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
//             <Input
//                 value={confirmPassword}
//                 onChangeText={(text) => {setConfirmPassword(text),setConfirmPasswordError('')}}
//                 title={"Confirm Password"}
//                 placeholder="Confirm Password"
//                 secureTextEntry={showConfirmPassword}
//                 rightIcon={showConfirmPassword ? IMAGES.eyeoff : IMAGES.eye}
//                 onPress={() => setShowConfirmPassword(!showConfirmPassword)}
//                 color={Colors.black}
//             />
//             {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}
//             <CustomButton onPress={onSavePressed} title={'Save'} marginTop={30} />
//             <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
//         </SafeAreaView>
//     )
// }

// export default Password

// const styles = StyleSheet.create({
//     title: {
//         ...title
//     },
//     dis: {
//         ...dis
//     },
//     errorText: {
//         color: 'red',
//         marginBottom: 10,
//         marginLeft:24
//     },
// });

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
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { IMAGES } from "../constant/images";
import { Medium, bottamText, dis, title } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "../constant/colors";
import Input from "../componets/input";
import CustomButton from "../componets/button";
import { widthPercentageToDP } from "react-native-responsive-screen";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import axios from "axios";
import apiConstant from "../api/apiConstant";
import Loader from "../componets/loder";

const { width, height } = Dimensions.get("window");

const Password = ({ navigation, route }) => {
  const { mail } = route.params;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [loding, setloding] = useState(false);
  const validatePassword = () => {
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      return false;
    } else {
      setPasswordError("");
      return true;
    }
  };

  const validateConfirmPassword = () => {
    if (confirmPassword !== password) {
      setConfirmPasswordError("Passwords do not match.");
      return false;
    } else {
      setConfirmPasswordError("");
      return true;
    }
  };

  const onSavePressed = () => {
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if (isPasswordValid && isConfirmPasswordValid) {
      handlepasswordlnApi();
    }
  };
  const handlepasswordlnApi = async () => {
    setloding(true);
    const requestData = { email: mail, confirmpassword: confirmPassword };
    axios({
      method: "post",
      url: apiConstant.createnewpassword,
      data: requestData,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
    })
      .then((res) => {
        console.log("loginnnnn", res.data.success);
        if (res.data.success) {
          setloding(false);
          console.log("successssssss");
          navigation.navigate("Login");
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
      {/* <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' && 'padding'} 
        // keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      > */}
      {/* <ScrollView contentContainerStyle={{ flexGrow: 1 }}> */}
      <KeyboardAwareScrollView
        bounces={false}
        // enableOnAndroid
        extraScrollHeight={40}
        keyboardShouldPersistTaps="handled"
        style={styles.subContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={IMAGES.passwordreset}
          style={{
            height: height <= 700 ? "60%" : "50%",
            width: "100%",
            resizeMode: "stretch",
            marginTop: height <= 700 ? -80 : 0,
          }}
        />
        <View style={{ marginHorizontal: 24, paddingBottom: 10 }}>
          <Text style={styles.title}>Enter new password</Text>
          <Text style={styles.dis}>
            You are changing password on{"\n"}
            <Text style={{ color: Colors.black, fontSize: RFValue(12) }}>
              {mail}
            </Text>
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: "absolute",
            left: 24,
            borderWidth: 1,
            borderRadius: 7,
            borderColor: Colors.primary,
            height: 35,
            width: 35,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: Colors.white,
            zIndex: 30,
            top: 60,
          }}
        >
          <Image
            source={IMAGES.back}
            style={{
              height: 24,
              width: 24,
            }}
          />
        </TouchableOpacity>
        {/* <Input
          // value={email}
          // onChangeText={(txt) => {
          //   setEmail(txt);
          //   setEmailError("");
          // }}
          title={"E-mail"}
          placeholder="Enter Email"
          // error={emailError}
          keyboardType="email-address"
          secureTextEntry={false}
        /> */}
        <Input
          value={password}
          onChangeText={(text) => {
            setPassword(text), setPasswordError("");
          }}
          title={"Password"}
          placeholder="Password"
          secureTextEntry={showPassword}
          rightIcon={showPassword ? IMAGES.eyeoff : IMAGES.eye}
          onPress={() => setShowPassword(!showPassword)}
          color={Colors.black}
        />
        {passwordError ? (
          <Text style={styles.errorText}>{passwordError}</Text>
        ) : null}
        <Input
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text), setConfirmPasswordError("");
          }}
          title={"Confirm Password"}
          placeholder="Confirm Password"
          secureTextEntry={showConfirmPassword}
          rightIcon={showConfirmPassword ? IMAGES.eyeoff : IMAGES.eye}
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          color={Colors.black}
        />

        {confirmPasswordError ? (
          <Text style={styles.errorText}>{confirmPasswordError}</Text>
        ) : null}
        <View
          style={{
            position: "absolute",
            bottom: RFValue(20),
            alignSelf: "center",
          }}
        >
          <CustomButton
            onPress={onSavePressed}
            title={"Log In"}
            width={widthPercentageToDP("85")}
          />
        </View>
      </KeyboardAwareScrollView>
      {/* <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text> */}
      {/* </ScrollView> */}
      {/* </KeyboardAvoidingView> */}
    </View>
  );
};

export default Password;
const styles = StyleSheet.create({
  title: {
    ...title,
  },
  dis: {
    ...dis,
  },
  errorText: {
    color: "red",
    // marginBottom: 5,
    marginLeft: 24,
    bottom: 10,
  },
  subContainer: {
    flex: 1,
    // paddingHorizontal: 16,
  },
  scrollContent: {
    flexGrow: 1,
    // justifyContent: 'center',
  },
});
