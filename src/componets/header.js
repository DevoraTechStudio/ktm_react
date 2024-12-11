import {
  Dimensions,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { RFValue } from "react-native-responsive-fontsize";
import { useNavigation } from "@react-navigation/native";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { Colors } from "../constant/colors";

const Header = ({
  back,
  title,
  edit,
  plus,
  endimage,
  onPress,
  name,
  onback,
  onPressss,
  onRight,
  Right
}) => {
  const navigation = useNavigation();
  const { width } = Dimensions.get("screen");
  return (
    <>
      <StatusBar backgroundColor={Colors.white} barStyle={"dark-content"} />
      <View
        style={[
          styles.container,
          {
            // paddingBottom: 15,
            // backgroundColor:'red'
          },
        ]}
      >
        {edit && (
          <TouchableOpacity
            onPress={onPress}
            style={{
              backgroundColor: Colors.primary,
              paddingHorizontal: 15,
              borderRadius: 7,
              height: 35,
              alignItems: "center",
              justifyContent: "center",
              position: "absolute",
              right: 24,
              // top: -2,
              zIndex: 30
            }}
          >
            <Text
              style={{
                fontSize: 15,
                color: Colors.white,
                fontFamily: SemiBold,
              }}
            >
              {name}
            </Text>
          </TouchableOpacity>
        )}
        {back && (
          <TouchableOpacity
            onPress={onback || (() => navigation.goBack())}

            style={{
              borderWidth: 1,
              borderRadius: 7,
              borderColor: Colors.primary,
              height: 30,
              width: 30,
              justifyContent: "center",
              alignItems: "center",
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
        )}
        <Text
          style={{
            color: Colors.black,
            fontSize: RFValue(16),
            fontFamily: SemiBold,
            paddingLeft: 20,
            flex: 1,
          }}
        >
          {title}
        </Text>

        {plus && (
          <TouchableOpacity
            style={{
              top: 2,
              // position: 'absolute',
              right: -2,
              // alignItems: "center",
              // justifyContent: "center",
            }}
            onPress={plus}
          >
            <Image
              source={endimage}
              style={{
                height: 30,
                width: 30,
                resizeMode: 'stretch'
              }}
            />
          </TouchableOpacity>
        )}
           {Right && (
          <TouchableOpacity
            onPress={onRight}

            style={{
              borderWidth: 1,
              borderRadius: 7,
              borderColor: Colors.primary,
              height: 30,
              width: 30,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              source={IMAGES.filter}
              style={{
                height: 18,
                width: 18,
              }}
            />
          </TouchableOpacity>
        )}
      </View>
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.gray1,
    flexDirection: "row",
    height: RFValue(45),
    alignItems: "center",
    marginTop: Platform.OS == "android" ? 40 : 8,
  },
});
