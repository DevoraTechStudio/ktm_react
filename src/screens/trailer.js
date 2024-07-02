import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { Medium, Regular, SemiBold, dis, title } from '../constant/styles';

const Trailer = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
    <Header
      back
      title={"Trailer Info"}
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
   
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingBottom:5}}
          >
                  <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
            }}
          >
         Fontaine
          </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: Medium,
                color: Colors.bluegray,
              }}
            >
             Plate No.<Text style={{color:Colors.primary}}>AA-229-DB</Text>
            </Text>
          </View>
       
        </View>
        
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: "row",
              marginTop: 20,
              justifyContent: "space-between",
              borderBottomWidth:0.8,paddingBottom:10,borderColor:Colors.border
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
              Modal Name
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
             Tata Ultra 2821.T
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
              justifyContent: "space-between",
              borderBottomWidth:0.8,paddingBottom:10,borderColor:Colors.border
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
             Truck Year
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
            1998
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
              justifyContent: "space-between",
              borderBottomWidth:0.8,paddingBottom:10,borderColor:Colors.border
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
             Odometer Miles
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
            78,452,15 M
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
              justifyContent: "space-between",
              borderBottomWidth:0.8,paddingBottom:10,borderColor:Colors.border
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
            VIN Number
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
           Tow Truck
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
              justifyContent: "space-between",  borderBottomWidth:0.8,paddingBottom:10,borderColor:Colors.border
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
            Last Inspection Date
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
           24, June 2024
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              marginTop: 10,
              justifyContent: "space-between",paddingBottom:10
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.bluegray,
              }}
            >
           Type
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Regular,
                color: Colors.black,
              }}
            >
          Non-Refrigerated
            </Text>
          </View>
         
         
        </View>

      </View>
  </SafeAreaView>
  )
}

export default Trailer

const styles = StyleSheet.create({})