import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Medium, SemiBold, dis, title } from "../constant/styles";
import { RFValue } from "react-native-responsive-fontsize";
import CustomButton from "../componets/button";

const UploadLicence = ({ navigation }) => {
  const [frontImage, setFrontImage] = React.useState(null);
  const [backImage, setBackImage] = React.useState(null);

  const selectImage = (side) => {
    launchImageLibrary({ mediaType: "photo" }, (response) => {
      if (response.assets && response.assets.length > 0) {
        if (side === "front") {
          setFrontImage(response.assets[0].uri);
        } else if (side === "back") {
          setBackImage(response.assets[0].uri);
        }
      }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Driving Licence"} />
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
          <Text style={styles.title}>Upload your Licence</Text>
          <Text style={styles.dis}>
            Please Upload Your Driving Licence front side and back side
          </Text>
          <Text style={styles.title1}>Front Side of Driving License</Text>
          <View>
            <Image
              style={{
                height: 171,
                width: 343,
                alignSelf: "center",
                marginTop: 15,
                borderRadius: 7,
              }}
              resizeMode="stretch"
              source={frontImage ? { uri: frontImage } : IMAGES.car}
            />
            {!frontImage && (
              <TouchableOpacity
                style={{
                  position: "absolute",
                  top: RFValue(75),
                  backgroundColor: Colors.primary,
                  borderRadius: 7,
                  alignSelf: "center",
                }}
                onPress={() => selectImage("front")}
              >
                <Text
                  style={{
                    color: Colors.white,
                    paddingVertical: 10,
                    paddingHorizontal: 30,
                    fontFamily: Medium,
                  }}
                >
                  Upload
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.title1}>Back Side of Driving License</Text>
          <View>
            <Image
              style={{
                height: 171,
                width: 343,
                alignSelf: "center",
                marginTop: 15,
                borderRadius: 7,
              }}
              resizeMode="stretch"
              source={backImage ? { uri: backImage } : IMAGES.car}
            />
            {!backImage && (
              <TouchableOpacity
                style={{
                  position: "absolute",
                  top: RFValue(75),
                  backgroundColor: Colors.primary,
                  borderRadius: 7,
                  alignSelf: "center",
                }}
                onPress={() => selectImage("back")}
              >
                <Text
                  style={{
                    color: Colors.white,
                    paddingVertical: 10,
                    paddingHorizontal: 30,
                    fontFamily: Medium,
                  }}
                >
                  Upload
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <CustomButton
          title={"Submit"}
          marginTop={10}
          onPress={() => navigation.navigate("Home")}
        />
        <View style={{ marginBottom: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadLicence;

const styles = StyleSheet.create({
  title: {
    ...title,
  },
  title1: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 16,
  },
  dis: {
    ...dis,
  },
});
