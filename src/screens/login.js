import { Dimensions, Image, KeyboardAvoidingView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { IMAGES } from '../constant/images'
import { Medium, bottamText } from '../constant/styles';
import { RFValue } from 'react-native-responsive-fontsize';
import { Colors } from '../constant/colors';
import Input from '../componets/input';
import CustomButton from '../componets/button';

const { width, height } = Dimensions.get('window');

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(true);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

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
      navigation.navigate("DrawerScreen")
      // navigation.navigate("Home")
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar translucent backgroundColor="transparent" barStyle={'dark-content'} />
      <KeyboardAvoidingView style={{flex:1}}>
      <Image source={IMAGES.login} style={{ height: height <= 700 ? '39%' : '36%', width: '100%', resizeMode: 'stretch' }} />
      <Input
        value={email}
        onChangeText={(txt) => {
          setEmail(txt);
          setEmailError("");
        }}
        title={"Email"}
        placeholder="Email"
        error={emailError}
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
      <CustomButton onPress={handleLogin} title={'Log In'} marginTop={30} />
      <Text onPress={() => navigation.navigate("EmailVerification")} style={{ marginHorizontal: 24, alignSelf: 'center', marginTop: 20, fontFamily: Medium, fontSize: RFValue(15), color: Colors.black }}>Forgot Password?</Text>
      <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
      </KeyboardAvoidingView>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({})
