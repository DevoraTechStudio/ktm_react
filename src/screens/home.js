import {
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  View,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { useNavigation } from "@react-navigation/native";
import { Images } from "@rnmapbox/maps";
import { widthPercentageToDP } from "react-native-responsive-screen";
import Modal from "react-native-modal";
import CheckBox from "react-native-check-box";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import { useSharedValue } from "react-native-reanimated";
import api from "../api/apiCall";
import apiConstant from "../api/apiConstant";
import { getData } from "../utils/storeData";
import Loader from "../componets/loder";

const { width } = Dimensions.get("window");

const Home = ({}) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [trips, setTrips] = useState([]);
  const [loading, setLoding] = useState(true);
  const plannedTrips = [
    { id: 1, clientName: "Client Name" },
    { id: 2, TripDate: "Client Two" },
    { id: 3, clientName: "Client Three" }
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSnapToItem = (index) => {
    setActiveIndex(index);
  };
  const drivertrip = async () => {
    const DriverData= await getData('DriverData')
    console.log('DriverData',DriverData);
    
    const requestData = {
      driverid:DriverData._id,
      token:DriverData.verifytoken,
    };
    // const requestData = {
    //   token: "ktmtest",
    //   driverid:"66a4c113cae5f40302656eae",
    // };
    try {
      const res = await api.drivertrip(requestData);
      console.log(res.data.drivertrips, "@@@@@@@@@@@@",requestData,apiConstant.drivertrip);
      setLoding(false)
      if (res.data.success) {
       
        setTrips(res.data.drivertrips)
        // navigation.navigate("MapViewScreen");
      } else {
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("errorweger", err,apiConstant.drivertrip,requestData);
    }
  };
  useEffect(() => {
    drivertrip()
  }, [])
  
  const progress = useSharedValue(0);
  const onPressPagination = (index) => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - progress.valueOf,
      animated: true,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      {loading&&<Loader/>}
      <View
        style={{
          flexDirection: "row",
          marginTop: Platform.OS == "android" && 35,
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
              resizeMode:'stretch'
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
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <Text
          style={{
            fontSize: 15,
            fontFamily: SemiBold,
            color: Colors.black,
            paddingHorizontal: 24,
          }}
        >
          Welcome, <Text style={{ color: Colors.primary }}>Josh</Text>
        </Text>
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 24,
            justifyContent: "space-between",
            marginTop: 10,
          }}
        >
          <View
            style={{
              backgroundColor: Colors.primary,
              padding: 10,
              borderRadius: 7,
              width: "45%",
            }}
          >
            <Text
              style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}
            >
              Completed Trips
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  color: Colors.white,
                  fontSize: 20,
                  fontFamily: SemiBold,
                  top: 10,
                }}
              >
                8
              </Text>
              <Image source={IMAGES.right} style={{ height: 40, width: 40 }} />
            </View>
          </View>
          <View
            style={{
              backgroundColor: "#2AB300",
              padding: 10,
              borderRadius: 7,
              width: "45%",
            }}
          >
            <Text
              style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}
            >
              Earnings
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  color: Colors.white,
                  fontSize: 20,
                  fontFamily: SemiBold,
                  top: 10,
                }}
              >
                $7,426.23
              </Text>
              <Image source={IMAGES.dollar} style={{ height: 38, width: 38 }} />
            </View>
          </View>
        </View>
        <View
          style={{
            paddingVertical: 15,
            paddingHorizontal: 20,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 7,
            marginHorizontal: 24,
            marginTop: 15,
          }}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.gray7,
              }}
            >
              Next Stop
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: Medium,
                color: Colors.black,
              }}
            >
              July 9, 2024
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: 237,
              marginTop: 10,
            }}
          >
            <Image source={IMAGES.flag} style={{ height: 20, width: 20 }} />
            <Text
              style={{
                fontSize: 13,
                fontFamily: Medium,
                color: Colors.black,
                paddingLeft: 10,
              }}
            >
              8H92+XHW, Beni 33200, Nepal
            </Text>
          </View>
        </View>
        <Text
          style={{
            fontSize: 15,
            fontFamily: SemiBold,
            color: Colors.black,
            paddingHorizontal: 24,
            marginTop: 20,
          }}
        >
          Current Trip
        </Text>
        <View
          style={{
            marginHorizontal: 24,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 7,
            // paddingHorizontal: 20,
            paddingBottom: 15,
            marginTop: 20,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <View
            style={{
              borderBottomWidth: 1,
              paddingHorizontal: 20,
              borderColor: Colors.border,
              paddingBottom: 10,
              backgroundColor: "#FAFBFE",
              paddingTop: 15,
            }}
          >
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
                fontSize: 14,
                fontFamily: Medium,
                color: Colors.primary,
                marginTop: 5,
              }}
            >
              #001456SDER
            </Text>
            <View
              style={{
                position: "absolute",
                right: 20,
                top: 15,
                backgroundColor: "#F8EEE9",
                padding: 8,
                borderRadius: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: Regular,
                  color: "#E7772C",
                }}
              >
                En Route
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                marginTop: 10,
                alignItems: "center",
              }}
            >
              <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: Medium,
                  color: Colors.black,
                  paddingLeft: 10,
                  width: widthPercentageToDP(72),
                }}
              >
                Little Grouse MountCO 80860, United States
              </Text>
            </View>
            <View>
              <Image style={{height:22,width:15,left:2.5,marginVertical:5}} tintColor={Colors.black} source={IMAGES.arrow}/>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Image
                source={IMAGES.roundlocation}
                style={{ height: 20, width: 20 }}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: Medium,
                  color: Colors.black,
                  paddingLeft: 10,
                  width: widthPercentageToDP(72),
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
                borderBottomWidth: 1,
                borderColor: Colors.border,
                paddingBottom: 10,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: Medium,
                  color: Colors.gray7,
                }}
              >
                Pick Up Date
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
                  color: Colors.gray7,
                }}
              >
                Drop Date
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
            {/* <View style={{justifyContent:'space-between',flexDirection:'row'}}>
            <TouchableOpacity style={{backgroundColor:Colors.white,borderRadius:3}}>
                    <Text style={{alignSelf:'center',fontSize:12,fontFamily:Medium}}>Trip Details</Text>
                  </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate("OdometerMiles")}
              // onPress={() => navigation.navigate("Proof")}
              style={{
                backgroundColor: Colors.primary,
                borderRadius: 7,
                alignSelf: "center",
                marginHorizontal: 24,
                justifyContent: "center",
                alignItems: "center",
                marginTop: 20,
                // height: 45,
                // width: "100%",
              }}
            >
              <Text
                style={{ color: "white", fontSize: 15, fontFamily: SemiBold }}
              >
                Start Trip
              </Text>
            </TouchableOpacity>
            </View> */}
              <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.messageButton}
            
            // onPress={() => navigation.navigate("TripDetails")}
            >
              <Text style={styles.messageText}>Trip Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.callButton} onPress={() => navigation.navigate("OdometerMiles")}>
              <Text style={styles.callText}>Start Trip</Text>
            </TouchableOpacity>
        </View>
          </View>
        </View>
        <Text
          style={{
            fontSize: 15,
            fontFamily: Medium,
            color: Colors.black,
            paddingHorizontal: 24,
          }}
        >
          Planned Trip
        </Text>
        <View>
          <Carousel
            loop
            width={width}
            height={width / 1.5}
            autoPlay={true}
            data={trips}
            scrollAnimationDuration={1000}
            autoPlayInterval={1500}
            onSnapToItem={handleSnapToItem}
            mode="parallax"
            modeConfig={{
              parallaxScrollingScale: 0.9,
              parallaxScrollingOffset: 65,
            }}
          
            // onSnapToItem={(index) => console.log('current index:', index)}
            renderItem={({ item, index }) => (
              <TouchableOpacity onPress={() => navigation.navigate("TripDetails",{item:item})}  style={[styles.carouselItem,{backgroundColor: index == 1 ? Colors.yellow : index == 2 ? Colors.darkblue : Colors.purple}]}>
                <View
                  style={{
                    flexDirection: "row",
                    // justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: Medium,
                      color: Colors.white,
                    }}
                  >
                    Client Name
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: Medium,
                      color: Colors.white,
                      marginLeft:53
                    }}
                  >
                    Trip Date
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 5,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: SemiBold,
                      color: Colors.white,
                    }}
                  >
                    {item.clientname}
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: SemiBold,
                      color: Colors.white,
                    }}
                  >
                   {item.tripstartdate} to {item.tripenddate}
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: Medium,
                    color: Colors.white,
                    marginTop: 15,
                  }}
                >
                  Location
                  
                </Text>
                <FlatList  
                data={item.stops}
                renderItem={({item,index})=>{
                  return(
                  <>
                   <View
                  style={{
                    marginTop: 10,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Image
                    style={{ tintColor: Colors.white, height: 20, width: 20 }}
                    source={index==0?IMAGES.round:IMAGES.location}
                  ></Image>
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: Medium,
                      color: Colors.white,
                      paddingLeft: 10,
                    }}
                  >
                   {item.stopadress}
                  </Text>
                </View>
                {/* <View
                  style={{
                    marginTop: 10,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Image
                    style={{ tintColor: Colors.white, height: 20, width: 20 }}
                    source={IMAGES.location}
                  ></Image>
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: Medium,
                      color: Colors.white,
                      paddingLeft: 10,
                      // width:190
                    }}
                  >
                    8GFV+6C, Beni 33200, Nepal
                  </Text>
                </View> */}
                  {/* <TouchableOpacity style={{width:90,height:29,backgroundColor:Colors.white,borderRadius:3,justifyContent:'center',marginLeft:"5%"}}>
                    <Text style={{alignSelf:'center',fontSize:12,fontFamily:Medium}}>Trip Details</Text>
                  </TouchableOpacity> */}
                  </>
                    )
                }}
                />
              </TouchableOpacity>
            )}
          />
          <View style={styles.pagination}>
            {trips.map((_, index) => (
              <View
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: 15,
                  marginHorizontal: 5,
                  borderWidth:  index === activeIndex ? 2 : 0,
                  borderColor:  index === activeIndex ? Colors.primary : Colors.gray,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        index === activeIndex ? Colors.primary : Colors.gray,
                    },
                  ]}
                />
              </View>
            ))}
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

  carouselItem: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    padding: 15,
    backgroundColor: Colors.primary,
    marginHorizontal: 20,
    marginTop: 10,
    // height:30,
    // width:50
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    // alignItems: 'center',

    // marginTop: 1,
    // backgroundColor: Colors.primary,
    paddingBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //  marginHorizontal:20
    marginTop:20
  },
  messageButton: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    // paddingVertical: 16,
    paddingHorizontal: 22,
    borderWidth:1,
    borderColor:Colors.border,height:40,justifyContent:'center'
   
  },
  messageText: {
    color: Colors.primary,
    fontSize: 15,
    fontFamily: SemiBold,
    
  },
  callButton: {
    backgroundColor: Colors.primary,
    borderRadius: 5,
    paddingHorizontal: 33,
    height:40,justifyContent:'center'
  },
  callText: {
    color: Colors.white,
    fontSize: 15,
    fontFamily: SemiBold,
  },
});
