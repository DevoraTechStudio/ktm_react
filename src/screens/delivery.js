import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { Medium, SemiBold } from '../constant/styles'
import { IMAGES } from '../constant/images'

const Delivery = ({navigation}) => {
  return (
    <SafeAreaView style={{
      flex: 1, backgroundColor: Colors.white
    }}>
      <Header
        back
        title={"Deliveries"}
      />
      <ScrollView>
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
          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10
              }}
            >
              Little Grouse MountCO 80860, United States
            </Text>
          </View>
          <View style={{ position: 'absolute', right: 20, top: 15, backgroundColor: '#E5F4E5', padding: 8, borderRadius: 5 }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: SemiBold,
                color: '#2AB300',
              }}
            >
              Ongoing
            </Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.roundlocation} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10
              }}
            >
              100 Cedar St, Victor, CO 80860, United States
            </Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={styles.view}
          >
            <Text
       style={styles.txt1}
            >
             Manager Name
            </Text>
            <Text
              style={styles.txt}
            >
             Alan Varl
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
             Client Name
            </Text>
            <Text
              style={styles.txt}
            >
             Athur Humeue
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
           Order Rate
            </Text>
            <Text
              style={styles.txt}
            >
           $150.45
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
             Truck Name
            </Text>
            <Text
              style={styles.txt}
            >
            Tow Truck
            </Text>
          </View>
          <View
          style={{ flexDirection: "row",
            marginTop: 20,
            justifyContent: "space-between",paddingBottom:10}}
          >
            <Text
             style={styles.txt1}
            >
             Trailer Name
            </Text>
            <Text
              style={styles.txt}
            >
           Trekker
            </Text>
          </View>
          {/* <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <TouchableOpacity
            // onPress={() => navigation.navigate("OdometerMiles")}
            onPress={() => navigation.navigate("Comment")}
            style={{
              backgroundColor:'#E6F0F8',
              borderRadius: 5,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              height: 45,
              width: "45%",
            }}
          >
            <Text style={{ color: Colors.primary, fontSize: 13, fontFamily: Medium }}>
            Comment
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate("OdometerMiles")}
            // onPress={() => navigation.navigate("MapViewScreen")}
            style={{
              backgroundColor: Colors.primary,
              borderRadius: 5,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              height: 45,
              width: "45%",
            }}
          >
            <Text style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}>
            Download Invoice
            </Text>
          </TouchableOpacity>
          </View> */}
        </View>

      </View>
        <View
        style={{
          marginHorizontal: 24,
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 7,
          // paddingHorizontal: 20,
          paddingBottom: 15,
          marginTop:30,overflow:'hidden' ,marginBottom:20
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
          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10
              }}
            >
              Little Grouse MountCO 80860, United States
            </Text>
          </View>
          <View style={{ position: 'absolute', right: 20, top: 15, backgroundColor: '#E5F4E5', padding: 8, borderRadius: 5 }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: SemiBold,
                color: '#2AB300',
              }}
            >
              Ongoing
            </Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
            <Image source={IMAGES.roundlocation} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: SemiBold,
                color: Colors.black, paddingLeft: 10
              }}
            >
              100 Cedar St, Victor, CO 80860, United States
            </Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={styles.view}
          >
            <Text
       style={styles.txt1}
            >
             Manager Name
            </Text>
            <Text
              style={styles.txt}
            >
             Alan Varl
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
             Client Name
            </Text>
            <Text
              style={styles.txt}
            >
             Athur Humeue
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
           Order Rate
            </Text>
            <Text
              style={styles.txt}
            >
           $150.45
            </Text>
          </View>
          <View
          style={styles.view}
          >
            <Text
             style={styles.txt1}
            >
             Truck Name
            </Text>
            <Text
              style={styles.txt}
            >
            Tow Truck
            </Text>
          </View>
          <View
          style={{ flexDirection: "row",
            marginTop: 20,
            justifyContent: "space-between",paddingBottom:10}}
          >
            <Text
             style={styles.txt1}
            >
             Trailer Name
            </Text>
            <Text
              style={styles.txt}
            >
           Trekker
            </Text>
          </View>
          {/* <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <TouchableOpacity
            // onPress={() => navigation.navigate("OdometerMiles")}
            onPress={() => navigation.navigate("Comment")}
            style={{
              backgroundColor:'#E6F0F8',
              borderRadius: 5,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              height: 45,
              width: "45%",
            }}
          >
            <Text style={{ color: Colors.primary, fontSize: 13, fontFamily: Medium }}>
            Comment
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate("OdometerMiles")}
            // onPress={() => navigation.navigate("MapViewScreen")}
            style={{
              backgroundColor: Colors.primary,
              borderRadius: 5,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              height: 45,
              width: "45%",
            }}
          >
            <Text style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}>
            Download Invoice
            </Text>
          </TouchableOpacity>
          </View> */}
        </View>

      </View>
      </ScrollView>
      </SafeAreaView>
  )
}

export default Delivery

const styles = StyleSheet.create({
  txt:{
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  txt1:{
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.gray,
  },view:{ flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth:1,borderColor:Colors.border,paddingBottom:10}
})