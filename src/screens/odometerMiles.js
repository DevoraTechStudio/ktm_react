import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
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

const OdometerMiles = ({ navigation }) => {
  const [frontImage, setFrontImage] = useState(null);
  const [isSealed, setIsSealed] = useState(false);
  const [isPadlocked, setIsPadlocked] = useState(false);
  const [odometerMiles, setOdometerMiles] = useState("");
  const [temperature, setTemperature] = useState("");
  const [base, setBase] = useState("");
  const [errors, setErrors] = useState({
    odometerMiles: "",
    temperature: "",
    frontImage: "",
    checkboxes: "",
  });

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
          setBase(base64String)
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
    console.log('cghbjjhnjkhjghkujy');
    
    const requestData = {
      token: "ktmtest",
      driverid:"66a4c113cae5f40302656eae",
      tripid: "66a76dcc5732d9794a390509",
      odometer: 34,
      tripstarttemperature: 63,
      type: "sealed",
      odometerimg: "data:image/png;base64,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"
    };
    try {
      const res = await api.pretrip(requestData);
      console.log(res.data, "@@@@@@@@@@@@",requestData);
      if (res.data.success) {
        navigation.navigate("MapViewScreen");
      } else {
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Pre-Trip Checklist"} />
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
      <View style={{ position: "absolute", bottom: 20, width: "100%" }}>
        <CustomButton title={"Submit"} onPress={handleSubmit} />
      </View>
    </SafeAreaView>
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
