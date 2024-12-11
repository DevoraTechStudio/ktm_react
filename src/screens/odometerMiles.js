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
    }
    // else if (!temperature) {
    //   errors.temperature = "Shipment Temperature is required";
    //   valid = false;
    // }
    // else if (!frontImage) {
    //   errors.frontImage = "Image is required";
    //   valid = false;
    // } 
    // else if (!isSealed && !isPadlocked) {
    //   errors.checkboxes = "At least one checkbox must be selected";
    //   valid = false;
    // }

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

  // const handleSealedChange = () => {
  //   if (!isSealed) {
  //     setIsPadlocked(false); // Uncheck Padlocked
  //   }
  //   setIsSealed(!isSealed);
  //   if (!isSealed || isPadlocked) {
  //     setErrors({ ...errors, checkboxes: "" });
  //   }
  // };

  // const handlePadlockedChange = () => {
  //   if (!isPadlocked) {
  //     setIsSealed(false); // Uncheck Sealed
  //   }
  //   setIsPadlocked(!isPadlocked);
  //   if (isSealed || !isPadlocked) {
  //     setErrors({ ...errors, checkboxes: "" });
  //   }
  // };
  const handleSealedChange = () => {
    setIsSealed(!isSealed);

    // Clear error if at least one checkbox is selected
    if (!isSealed || isPadlocked) {
      setErrors({ ...errors, checkboxes: "" });
    }
  };

  const handlePadlockedChange = () => {
    setIsPadlocked(!isPadlocked);

    // Clear error if at least one checkbox is selected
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
      // tripstarttemperature: temperature,
      // type: typee,
      odometerimg: base && `data:image/jpeg;base64,${base}`
    };
    try {
      // setLoding(false)
      const res = await api.pretrip(requestData);
      console.log("@@@@@@@@@@@@", res.data, requestData);
      if (res.data.success) {
        setLoding(false);
        console.log("reg");
        navigation.navigate("MapViewScreen", { item: item });
        await storeData("CURRENTTRIPDATA", item);
        // navigation.navigate("MapViewScreen",{tripid:tripid});
      } else {
        setLoding(false);
        Alert.alert(res.data.message);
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
        {/* <View style={{ marginHorizontal: 24 }}>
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
        </View> */}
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
