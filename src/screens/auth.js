import React, { useEffect } from "react";
import { getData } from "../utils/storeData.js";
import { Image, StatusBar, View } from "react-native";
import { IMAGES } from "../constant/images.js";
import { useNavigationState } from "@react-navigation/native";
const Auth = (props) => {
  const getAuthData = async () => {
    const auth = await getData("DriverData");
    // console.log("auth.........,.", auth);
    if (auth) {
      props.navigation.replace("DrawerScreen");
      console.log("DrawerScreen");
    } else {
      props.navigation.replace("Login");
      console.log("Login");
    }
  };
  const currentRoute = useNavigationState((state) => state.routes[state.index]);
  useEffect(() => {
    console.log("📌 Current Screen:", currentRoute?.name);
  }, [currentRoute]);
  useEffect(() => {
    getAuthData();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle={'dark-content'} />
      <Image source={IMAGES.splash} style={{ height: '100%', width: '100%' }} resizeMode='stretch' />
    </View>
  );
};
export default Auth;

