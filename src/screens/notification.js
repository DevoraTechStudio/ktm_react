import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Header from '../componets/header'
import { Colors } from '../constant/colors'
import { IMAGES } from '../constant/images'
import { Medium, Regular, SemiBold } from '../constant/styles'

const Notification = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Notification"}
      />
         <View
        style={{
          marginHorizontal: 24,
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 7,
          // paddingHorizontal: 20,
          paddingBottom: 15,
          marginTop:30,overflow:'hidden' 
        }}
      >
        <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10,backgroundColor:'#FAFBFE',paddingTop:15}}>
          <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
            }}
          >
            Jordan Whitt
          </Text>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Regular,
              color: Colors.border2,
            }}
          >
           10 min ago
          </Text>
          </View>
          <Text
            style={{
              fontSize: 16,
              fontFamily: Medium,
              color: Colors.border1,
            }}
          >
            Order ID: #001456SDER
          </Text>
          

       
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: "row",
              marginTop: 20,
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontFamily: SemiBold,
                color: Colors.gray,
              }}
            >
              Pick Up Time
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: SemiBold,
                color: Colors.black,
              }}
            >
              25 Jun, 2024 at 10:00 PM
            </Text>
          </View>
          
        </View>

      </View>
      {/* <Image source={IMAGES.no} resizeMode='stretch' style={{ height: 260, width: 300, alignSelf: 'center', marginTop: 150 }} /> */}
    </SafeAreaView>
  )
}

export default Notification

const styles = StyleSheet.create({})