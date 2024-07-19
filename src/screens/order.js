import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../componets/header'
import { Colors } from '../constant/colors'
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import CommentScreen from './comment';
import Stop from './stop';
import { Medium } from '../constant/styles';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import Documents from './documents';
import DeliveryInfo from './deliveryInfo';

const Order = () => {
    const Tab = createMaterialTopTabNavigator();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={'#001456SDER'} />
            <Tab.Navigator
          initialRouteName={""}
          style={{marginTop: heightPercentageToDP('0.5')}}
          screenOptions={{
            // tabBarLabelStyle: {},
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.gray1, 
            tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: '400',
              fontFamily: Medium,
              textTransform: 'none',
            },
            tabBarLabelStyle:{
fontSize:9
            },
            tabBarIndicatorStyle: {
              backgroundColor: Colors.primary,
              height: 3,
            },
            // tabBarScrollEnabled:true,
          }}>
          {/* <Tab.Screen
            name="NewRecruitsTopTab"
            component={}
            options={{
              tabBarLabel: 'New',
            }}
          />
          <Tab.Screen
            name="HotListTopTab"
            component={}
            options={{tabBarLabel: 'Hot'}}
          /> */}
          <Tab.Screen
            name="DeliveryInfo"
            component={DeliveryInfo}
            // options={{tabBarLabel: 'Other Rounds'}}
          />
          <Tab.Screen
            name="Documents"
            component={Documents}
            // options={{tabBarLabel: 'Other Rounds'}}
          />
          <Tab.Screen
            name="CommentScreen"
            component={CommentScreen}
            // options={{tabBarLabel: 'Other Rounds'}}
          />
          <Tab.Screen
            name="Stop"
            component={Stop}
            // options={{tabBarLabel: 'Drafted Me'}}
          />
        </Tab.Navigator>
            </SafeAreaView>
    )
}

export default Order

const styles = StyleSheet.create({})