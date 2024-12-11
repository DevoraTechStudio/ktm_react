

import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Header from "../componets/header";
import { Colors } from "../constant/colors";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import CommentScreen from "./comment";
import Stop from "./stop";
import { Medium } from "../constant/styles";
import { heightPercentageToDP } from "react-native-responsive-screen";
import Documents from "./documents";
import DeliveryInfo from "./deliveryInfo";
import TripDetails from "./tripDetails";

const TripDetailsTab = ({ route,navigation }) => {
    const { item } = route.params;
    const Tab = createMaterialTopTabNavigator();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={"#Ktm" + item.uniquetripid} />
            
            <Tab.Navigator
                initialRouteName={""}
                style={{ marginTop: heightPercentageToDP("0.5") }}
                screenOptions={{
                    // tabBarLabelStyle: {},
                    tabBarActiveTintColor: Colors.primary,
                    tabBarInactiveTintColor: Colors.gray,
                    tabBarLabelStyle: {
                        fontSize: 14,
                        fontWeight: "400",
                        fontFamily: Medium,
                        // textTransform: 'none',
                    },
                    tabBarLabelStyle: {
                        fontSize: 10,
                        fontFamily: Medium,
                    },
                    tabBarIndicatorStyle: {
                        backgroundColor: Colors.primary,
                        height: 3,
                    },
                    // tabBarScrollEnabled:true,
                }}
            >
                <Tab.Screen
                    name="TripDetails"
                    component={TripDetails}
                    initialParams={{ item: item,header:true }}
                />

                <Tab.Screen
                    name="Comments"
                    component={CommentScreen}
                    initialParams={{ itemData: item }}
                />

            </Tab.Navigator>
        </SafeAreaView>
    );
};

export default TripDetailsTab;

const styles = StyleSheet.create({});
