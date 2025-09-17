import { ActivityIndicator, View } from "react-native";
import React from "react";
// import LoaderKit from "react-native-loader-kit";
import { Colors } from "../constant/colors";

const Loader = ({ color,backgroundColor }) => {
  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 20,
        backgroundColor:backgroundColor?backgroundColor: "#000000",
        opacity: 0.7,
        // flex:1
      }}
    >
      <ActivityIndicator
        animating={true}
        size={'large'}
        color={color? color : Colors.primary}
      />
      {/* <LoaderKit
        style={{ width: 100, height: 100 }}
        name={"BallScaleMultiple"} // Optional: see list of animations below
        color={color ? color : Colors.primary} // Optional: color can be: 'red', 'green',... or '#ddd', '#ffffff',...
      /> */}
    </View>
  );
};

export default Loader;
