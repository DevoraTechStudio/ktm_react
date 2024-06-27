import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { IMAGES } from '../constant/images'
import { Medium, Regular } from '../constant/styles'

const Financial = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={'Financial Dashboard'} />
      <View style={{ backgroundColor: Colors.primary, flexDirection: 'row', height: 50, justifyContent: 'space-between', alignItems: 'center', borderRadius: 5 ,marginTop:20,paddingHorizontal:8,marginHorizontal:24}}>
            <Text style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.white,
              paddingRight: 10
            }}>
              Total Earings
            </Text>
            <View style={{ height: 35, borderRadius: 5, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center',paddingHorizontal:15 }}>
            <Text style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
            }}>
                $20,789.45
              </Text>
            </View>
          </View>
          <Text style={{
              fontSize: 18,
              fontFamily: Medium,
              color: Colors.black,
              paddingHorizontal:24,marginTop:20
            }}>Transactions</Text>
            <View style={{flexDirection:'row',marginHorizontal:24,marginTop:10,alignItems:'center',paddingBottom:12,borderBottomWidth:1,borderColor:Colors.border}}>
            <Image source={IMAGES.user} style={{ height: 50, width: 50,borderRadius:50 }}  resizeMode='stretch'/>
            <View style={{ marginLeft:15}}>
            <Text style={{
              fontSize: 14,
              fontFamily: Medium,
              color: Colors.black,
            }}>Mathilde Langevin</Text>
             <Text style={{
              fontSize: 12,
              fontFamily: Regular,
              color: Colors.bluegray,
            }}>24 June 2024 at 10:15 pm</Text>
            </View>
            <Text style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
              position:'absolute',right:0
            }}>$154.12</Text>
            </View>
            <View style={{flexDirection:'row',marginHorizontal:24,marginTop:10,alignItems:'center',paddingBottom:12,borderBottomWidth:1,borderColor:Colors.border}}>
            <Image source={IMAGES.user1} style={{ height: 50, width: 50,borderRadius:50 }}  resizeMode='stretch'/>
            <View style={{ marginLeft:15}}>
            <Text style={{
              fontSize: 14,
              fontFamily: Medium,
              color: Colors.black,
            }}>Mathilde Langevin</Text>
             <Text style={{
              fontSize: 12,
              fontFamily: Regular,
              color: Colors.bluegray,
            }}>24 June 2024 at 10:15 pm</Text>
            </View>
            <Text style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
              position:'absolute',right:0
            }}>$154.12</Text>
            </View>
            <View style={{flexDirection:'row',marginHorizontal:24,marginTop:10,alignItems:'center',paddingBottom:12,borderBottomWidth:1,borderColor:Colors.border}}>
            <Image source={IMAGES.user} style={{ height: 50, width: 50,borderRadius:50 }}  resizeMode='stretch'/>
            <View style={{ marginLeft:15}}>
            <Text style={{
              fontSize: 14,
              fontFamily: Medium,
              color: Colors.black,
            }}>Mathilde Langevin</Text>
             <Text style={{
              fontSize: 12,
              fontFamily: Regular,
              color: Colors.bluegray,
            }}>24 June 2024 at 10:15 pm</Text>
            </View>
            <Text style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
              position:'absolute',right:0
            }}>$154.12</Text>
            </View>
    </SafeAreaView>
  )
}

export default Financial

const styles = StyleSheet.create({})