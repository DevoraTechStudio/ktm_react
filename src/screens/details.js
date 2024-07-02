import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { SemiBold } from '../constant/styles'
import { IMAGES } from '../constant/images'
import { widthPercentageToDP } from 'react-native-responsive-screen'

const Details = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
    <Header
      back
      title={"Trip Details"}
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
          <Text
            style={{
              fontSize: 15,
              fontFamily: SemiBold,
              color: Colors.black,
            }}
          >
            Jordan Whitt
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontFamily: SemiBold,
              color: Colors.primary,
            }}
          >
            Order ID: #001456SDER
          </Text>
          <View style={{position:'absolute',right:20,top:15,backgroundColor:'#F8EEE9',padding:8,borderRadius:5}}>
          <Text
            style={{
              fontSize: 15,
              fontFamily: SemiBold,
              color: '#E7772C',
            }}
          >
            Ongoing
          </Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10,width:widthPercentageToDP(72)
              }}
            >
              Little Grouse MountCO 80860, United States
            </Text>
          </View>

          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.roundlocation} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10,width:widthPercentageToDP(72)
              }}
            >
              100 Cedar St, Victor, CO 80860, United States
            </Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: "row",
              marginTop: 20,
              justifyContent: "space-between",
              borderBottomWidth:1,borderColor:Colors.border,paddingBottom:10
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
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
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
    </SafeAreaView>
  )
}

export default Details

const styles = StyleSheet.create({})