import {
  Dimensions,
  Image,
  ImageBackground,
  Keyboard,
  StatusBar,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React from "react";
import { IMAGES } from "../constant/images";
import { Colors } from "../constant/colors";
import { Medium, SemiBold, bottamText } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import CustomButton from "../componets/button";

const { width, height } = Dimensions.get("window");
const Started = ({ navigation }) => {
  const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );
  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
      <ImageBackground
        source={IMAGES.started}
        style={{ height: height <= 700 ? "92%" : "95%", width: "100%" }}
      >
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle={"dark-content"}
        />
        <Text style={styles.text}>Safe & Faster{"\n"}Logistics Services</Text>
        <Text style={styles.dis}>
          Our logistics service provide end-to-end solution for all your
          shipping needs.
        </Text>
      </ImageBackground>
      <CustomButton
        onPress={() => navigation.navigate("Login")}
        title={"Get Started"}
        bottom={height <= 700 ? 40 : 60}
      />
      <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
    </View>
  );
};

export default Started;

const styles = StyleSheet.create({
  text: {
    fontFamily: SemiBold,
    fontSize: RFValue(28),
    textAlign: "center",
    position: "absolute",
    bottom: height <= 700 ? RFValue(130) : RFValue(145),
    alignSelf: "center",
    color: Colors.black,
  },
  dis: {
    fontFamily: Medium,
    fontSize: RFValue(13),
    textAlign: "center",
    position: "absolute",
    bottom: height <= 700 ? RFValue(70) : RFValue(80),
    alignSelf: "center",
    color: Colors.textGray,
    marginHorizontal: 30,
  },
});
