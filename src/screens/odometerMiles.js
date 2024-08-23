import {
  Alert,
  Image,
  Keyboard,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import Input from "../componets/input";
import { IMAGES } from "../constant/images";
import { launchImageLibrary } from "react-native-image-picker";
import { RFValue } from "react-native-responsive-fontsize";
import { Medium, Regular, SemiBold } from "../constant/styles";
import CustomButton from "../componets/button";
import CheckBox from "react-native-check-box";
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from "react-native-responsive-screen";
import api from "../api/apiCall";
import { getData, storeData } from "../utils/storeData";
import Loader from "../componets/loder";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const OdometerMiles = ({ navigation, route }) => {
  const { item } = route.params;
  const [frontImage, setFrontImage] = useState(null);
  const [isSealed, setIsSealed] = useState(false);
  const [isPadlocked, setIsPadlocked] = useState(false);
  const [odometerMiles, setOdometerMiles] = useState("");
  const [temperature, setTemperature] = useState("");
  const [base, setBase] = useState("");
  const [loading, setLoding] = useState(false);
  const [errors, setErrors] = useState({
    odometerMiles: "",
    temperature: "",
    frontImage: "",
    checkboxes: "",
  });
  const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );
  // const selectImage = () => {
  //   launchImageLibrary({ mediaType: "photo" }, (response) => {
  //     console.log('response',response);
  //     if (response.assets && response.assets.length > 0) {
  //       setFrontImage(response.assets[0].uri);
  //       setErrors({ ...errors, frontImage: "" });
  //     }
  //   });
  // };
  const selectImage = () => {
    launchImageLibrary(
      { mediaType: "photo", includeBase64: true },
      (response) => {
        if (response.assets && response.assets.length > 0) {
          const base64String = response.assets[0].base64;
          setFrontImage(response.assets[0].uri);
          setErrors({ ...errors, frontImage: "" });
          // console.log('response', response);
          // Now you can use the base64String
          setBase(base64String);
          // console.log("Base64 String:", base64String);
        }
      }
    );
  };
  const validate = () => {
    let valid = true;
    let errors = {};

    if (!odometerMiles) {
      errors.odometerMiles = "Odometer Miles is required";
      valid = false;
    } else if (!temperature) {
      errors.temperature = "Shipment Temperature is required";
      valid = false;
    } else if (!frontImage) {
      errors.frontImage = "Image is required";
      valid = false;
    } else if (!isSealed && !isPadlocked) {
      errors.checkboxes = "At least one checkbox must be selected";
      valid = false;
    }

    setErrors(errors);
    return valid;
  };
  const handleSubmit = () => {
    if (validate()) {
      setLoding(true);
      // navigation.navigate("MapViewScreen");
      PreTripApiCall();
    }
  };
  const handleOdometerChange = (text) => {
    setOdometerMiles(text);
    if (text) {
      setErrors({ ...errors, odometerMiles: "" });
    }
  };

  const handleTemperatureChange = (text) => {
    setTemperature(text);
    if (text) {
      setErrors({ ...errors, temperature: "" });
    }
  };

  const handleSealedChange = () => {
    if (!isSealed) {
      setIsPadlocked(false); // Uncheck Padlocked
    }
    setIsSealed(!isSealed);
    if (!isSealed || isPadlocked) {
      setErrors({ ...errors, checkboxes: "" });
    }
  };

  const handlePadlockedChange = () => {
    if (!isPadlocked) {
      setIsSealed(false); // Uncheck Sealed
    }
    setIsPadlocked(!isPadlocked);
    if (isSealed || !isPadlocked) {
      setErrors({ ...errors, checkboxes: "" });
    }
  };
  const PreTripApiCall = async () => {
    setLoding(true);
    console.log("regewgerg");
    const typee = isSealed ? "sealed" : isPadlocked ? "padlocked" : "";
    const DriverData = await getData("DriverData");
    // console.log("DriverData", DriverData);
    console.log("regwrgvef");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: item._id,
      odometer: odometerMiles,
      tripstarttemperature: temperature,
      type: typee,
      // odometerimg:base
      odometerimg:
        "data:image/png;base64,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",
    };
    try {
      // setLoding(false)
      const res = await api.pretrip(requestData);
      console.log(res.data, "@@@@@@@@@@@@");
      if (res.data.success) {
        setLoding(false);
        console.log("reg");
        navigation.navigate("MapViewScreen", { item: item });
        await storeData("CURRENTTRIPDATA", item);
        // navigation.navigate("MapViewScreen",{tripid:tripid});
      } else {
        setLoding(false);
        // Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      setLoding(false);
    }
  };
  return (
    // <DismissKeyboard>
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Pre-Trip Checklist"} />
      {loading && <Loader />}
      <KeyboardAwareScrollView
        bounces={false}
        // enableOnAndroid
        extraScrollHeight={35}
        keyboardShouldPersistTaps="handled"
        style={styles.subContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 30,
          }}
        >
          <Input
            iconSource={IMAGES.timer}
            width={widthPercentageToDP("70%")}
            value={odometerMiles}
            onChangeText={handleOdometerChange}
            validation={"*"}
            title={"Odometer Miles"}
            placeholder="Enter Odometer Miles"
            error={errors.odometerMiles}
            keyboardType="number-pad"
          />
          <TouchableOpacity onPress={selectImage}>
            <Image
              source={frontImage ? { uri: frontImage } : IMAGES.image}
              style={{
                height: heightPercentageToDP(6),
                width: heightPercentageToDP(6),
                borderRadius: 7,
                right: 24,
                top: 5,
                borderWidth: 1,
                borderColor: errors.frontImage ? Colors.red : Colors.border,
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={{ marginHorizontal: 24 }}>
          <Text
            style={{
              fontSize: 14,
              color: Colors.black,
              fontFamily: Medium,
              marginTop: 5,
            }}
          >
            Shipment Temperature<Text style={{ color: Colors.red }}>*</Text>
          </Text>
          <View
            style={{
              backgroundColor: Colors.bluegray,
              backgroundColor: "#E6EFF7",
              borderRadius: 7,
              marginTop: RFValue(5),
            }}
          >
            <View
              style={{
                paddingVertical: Platform.OS == "ios" && RFValue(10),
                borderWidth: 1,
                borderColor: Colors.gray1,
                borderRadius: 7,
                backgroundColor: "#FAFBFE",
                paddingHorizontal: 20,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Image source={IMAGES.temp} style={{ height: 20, width: 20 }} />
              <TextInput
                keyboardType="number-pad"
                placeholderTextColor={"#68778A"}
                style={{
                  fontFamily: Medium,
                  color: Colors.bluegray,
                  fontSize: 14,
                  left: 5,
                  paddingRight: 20,
                  width: "85%",
                }}
                placeholder="Enter Temperature"
                value={temperature}
                onChangeText={handleTemperatureChange}
              />
              <View
                style={{
                  backgroundColor: "#E8EAEF",
                  paddingVertical: 6,
                  borderRadius: 5,
                  paddingHorizontal: 8,
                }}
              >
                <Text style={{ color: Colors.black }}>°F</Text>
              </View>
            </View>

            <View
              style={{
                paddingVertical: RFValue(12),
                backgroundColor: "#E6EFF7",
                borderRadius: 7,
                paddingHorizontal: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: Regular,
                  color: Colors.primary,
                  fontSize: 13,
                }}
              >
                Note: Every 3 Hours Update Temperature
              </Text>
            </View>
          </View>
          {errors.temperature ? (
            <Text style={styles.errorText}>{errors.temperature}</Text>
          ) : null}
          <View style={{ marginTop: 20 }}>
            <View style={styles.checkboxContainer}>
              <CheckBox
                style={styles.checkbox}
                onClick={handleSealedChange}
                isChecked={isSealed}
                rightText={"Sealed"}
                rightTextStyle={styles.checkboxText}
                checkedCheckBoxColor={Colors.primary}
                uncheckedCheckBoxColor={Colors.primary}
              />
            </View>
            <View style={styles.checkboxContainer}>
              <CheckBox
                style={styles.checkbox}
                onClick={handlePadlockedChange}
                isChecked={isPadlocked}
                rightText={"Padlocked"}
                rightTextStyle={styles.checkboxText}
                checkedCheckBoxColor={Colors.primary}
                uncheckedCheckBoxColor={Colors.primary}
              />
            </View>
            {errors.checkboxes ? (
              <Text style={styles.errorText}>{errors.checkboxes}</Text>
            ) : null}
          </View>
        </View>
      </KeyboardAwareScrollView>
      <View style={{ position: "absolute", bottom: 20, width: "100%" }}>
        <CustomButton title={"Submit"} onPress={handleSubmit} />
      </View>
    </SafeAreaView>
    // </DismissKeyboard>
  );
};

export default OdometerMiles;

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: "row",
  },
  checkbox: {
    flex: 1,
    padding: 10,
  },
  checkboxText: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: Regular,
  },
  errorText: {
    color: Colors.red,
    fontSize: 12,
    marginTop: 5,
    fontFamily: Regular,
  },
});
