import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { useNavigation } from "@react-navigation/native";
import { Images } from "@rnmapbox/maps";
import { widthPercentageToDP } from "react-native-responsive-screen";
const Home = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View
        style={{
          flexDirection: "row",
          marginTop: Platform.OS == 'android' && 0,
          paddingHorizontal: 24,
          alignItems: "center",
          justifyContent: "center",
          // backgroundColor:'red',
          height: 60,
          borderBottomWidth: 1.5,
          borderBottomColor: Colors.gray1,
          marginBottom: 20,
        }}
      >
        <TouchableOpacity
          style={{ position: "absolute", left: 24 }}
          onPress={() => navigation.openDrawer()}
        >
          <Image
            source={IMAGES.menu}
            style={{
              height: 30,
              width: 30,
              alignSelf: "center",
              alignItems: "center",
              transform: [{ rotate: "180deg" }],
            }}
          />
        </TouchableOpacity>
        <Image
          source={IMAGES.logo}
          style={{ height: 45, width: 45, position: "absolute", right: 24 }}
        />
        <Text
          style={{
            fontSize: 16,
            fontFamily: SemiBold,
            color: Colors.black,
          }}
        >
          KTM Logistics
        </Text>
      </View>
      <ScrollView bounces={false}>
      <View style={{ marginHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>


        <Text
          style={{
            fontSize: 15,
            fontFamily: SemiBold,
            color: Colors.black,
          }}
        >
          Dashboard
        </Text>
        <View style={{ borderWidth: 1, borderColor: Colors.border, padding: 5, flexDirection: 'row', alignItems: 'center' }}>
          <Image source={IMAGES.filter} style={{ height: 20, width: 20, marginRight: 10 }} />
          <Text style={{
            fontSize: 15,
            fontFamily: SemiBold,
            color: Colors.black,
          }}>Filter</Text>
        </View>
      </View>
      {/* <View style={{ marginHorizontal: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
          <View style={{ backgroundColor: Colors.primary, flexDirection: 'row', height: 50, justifyContent: 'space-between', alignItems: 'center', borderRadius: 5, width: '45%', paddingHorizontal: 8 }}>
            <Text style={{
              fontSize: 13,
              fontFamily: Medium,
              color: Colors.white,
              paddingRight: 10
            }}>
              Total Trip
            </Text>
            <View style={{ height: 35, width: 35, borderRadius: 5, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.black,
              }}>
                2
              </Text>
            </View>
          </View>
          <View style={{ backgroundColor: "#06C167", flexDirection: 'row', height: 50, justifyContent: 'space-between', alignItems: 'center', borderRadius: 5, width: '45%', paddingHorizontal: 8 }}>
            <Text style={{
              fontSize: 13,
              fontFamily: Medium,
              color: Colors.white,
              paddingRight: 10
            }}>
              Complete Trip
            </Text>
            <View style={{ height: 35, width: 35, borderRadius: 5, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.black,
              }}>
                5
              </Text>
            </View>
          </View>
        </View>
       
       </View>
      */}
      <View style={{ paddingVertical: 15, paddingHorizontal: 20, borderWidth: 1, borderColor: Colors.border, borderRadius: 7, marginHorizontal: 24, marginTop: 15 }}>
        <Text style={{
          fontSize: 15,
          fontFamily: Medium,
          color: Colors.bluegray,
        }}>Ongoing Trip</Text>
        <Text style={{
          fontSize: 20,
          fontFamily: Medium,
          color: Colors.black,
          marginVertical:8
        }} >1</Text>
   <View style={{flexDirection: 'row', alignItems: 'center' }}>
        <View style={{  padding: 5, flexDirection: 'row', alignItems: 'center',borderRadius:4,backgroundColor:'#EAF7E5' }}>
        <Image source={IMAGES.up} style={{ height: 20, width: 20, marginRight: 10 }} />
        <Text style={{color:'#2AB300'}}>
        12.56%
        </Text>
        </View>
        <Text style={{
          fontSize: 13,
          fontFamily: Regular,
          color: Colors.bluegray,
          left:15
        }}>Compared to last month</Text>
        
        </View>
     
      </View>
      <View style={{ paddingVertical: 15, paddingHorizontal: 20, borderWidth: 1, borderColor: Colors.border, borderRadius: 7, marginHorizontal: 24, marginTop: 15 }}>
        <Text style={{
          fontSize: 15,
          fontFamily: Medium,
          color: Colors.bluegray,
        }}>Complete Trip</Text>
        <Text style={{
          fontSize: 20,
          fontFamily: Medium,
          color: Colors.black,
          marginVertical:8
        }}>4</Text>
       <View style={{flexDirection: 'row', alignItems: 'center' }}>
        <View style={{  padding: 5, flexDirection: 'row', alignItems: 'center',borderRadius:4,backgroundColor:'#EAF7E5' }}>
        <Image source={IMAGES.up} style={{ height: 20, width: 20, marginRight: 10 }} />
        <Text style={{color:'#2AB300'}}>
        12.56%
        </Text>
        </View>
        <Text style={{
          fontSize: 13,
          fontFamily: Regular,
          color: Colors.bluegray,
          left:15
        }}>Compared to last month</Text>
        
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
          marginTop: 30, overflow: 'hidden',marginBottom:20
        }}
      >

        <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: '#FAFBFE', paddingTop: 15 }}>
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
          <View style={{ position: 'absolute', right: 20, top: 15, backgroundColor: '#F8EEE9', padding: 8, borderRadius: 5 }}>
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
                fontFamily: Medium,
                color: Colors.black, paddingLeft: 10, width: widthPercentageToDP(72)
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
                fontFamily: Medium,
                color: Colors.black, paddingLeft: 10, width: widthPercentageToDP(72)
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
              borderBottomWidth: 1, borderColor: Colors.border, paddingBottom: 10
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontFamily: Medium,
                color: Colors.gray,
              }}
            >
              Pick Up Time
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: Medium,
                color: Colors.black,
              }}
            >
              25 Jun, 2024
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
                fontFamily: Medium,
                color: Colors.gray,
              }}
            >
             Drop Time
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: Medium,
                color: Colors.black,
              }}
            >
             26, Jun 2024
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate("OdometerMiles")}
            // onPress={() => navigation.navigate("Proof")}
            style={{
              backgroundColor: Colors.primary,
              borderRadius: 10,
              alignSelf: "center",
              marginHorizontal: 24,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 50,
              height: 45,
              width: "100%",
            }}
          >
            <Text style={{ color: "white", fontSize: 15, fontFamily: SemiBold }}>
              Start Trip
            </Text>
          </TouchableOpacity>
        </View>

      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
