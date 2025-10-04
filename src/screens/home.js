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
  BackHandler,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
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
import Vector from "../componets/vector";
import axios from "axios";
import socket from "./socket";

const { width } = Dimensions.get("window");

const Home = ({}) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [trips, setTrips] = useState([]);
  const [pretrips, setpreTrips] = useState([]);
  const [loading, setLoding] = useState(true);
  const [driverdata, setDriverData] = useState({}); // object
  const [deliverisData, setdeliverisData] = useState(0); // number
  const [curruntData, setcurentData] = useState([]); // array
  // console.log("DriverData", driverdata);
  // const plannedTrips = [
  //   { id: 1, clientName: "Client Name" },
  //   { id: 2, TripDate: "Client Two" },
  //   { id: 3, clientName: "Client Three" },
  // ];
  const [activeIndex, setActiveIndex] = useState(0);

  const firstTrip = trips[1];
  // console.log(">>>>>>>>.",firstTrip);
  const handleBackPress = useCallback(() => {
    Alert.alert("Hold on!", "Are you sure you want to exit?", [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      { text: "YES", onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  }, []);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        handleBackPress
      );

      return () => subscription.remove(); // ✅ correct cleanup
    }, [handleBackPress])
  );

  const handleSnapToItem = (index) => {
    setActiveIndex(index);
  };
  const drivertrip = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    // console.log("DriverData", DriverData);

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await api.drivertrip(requestData);
      // console.log(
      //   res.data,
      //   "@@@@@@@@@@@@"
      //   // requestData,
      //   // apiConstant.drivertrip
      // );
      // setLoding(false);
      if (res.data.success) {
        setLoding(false);
        setTrips(res.data.drivertrips);
        // navigation.navigate("MapViewScreen");
      } else {
        setLoding(false);
        // Alert.alert(res.data.message);
      }
    } catch (err) {
      setLoding(false);
      console.log("error", err);
    }
  };
  const driverpretripp = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    // console.log("DriverData", DriverData);
    setDriverData(DriverData);
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await api.driverpretrip(requestData);

      if (res.data.success) {
        setLoding(false);
        // console.log(res.data.drivertrips, "@@@@@@@@@@@@res.datadriverpretrip");
        setpreTrips(res.data.drivertrips);
      } else {
        // console.log(res.data, "@@@@@@@@@@@@res.datadriverpretrip",DriverData._id);
        setLoding(false);
      }
    } catch (err) {
      setLoding(false);
      console.log("err", err);
    }
  };
  const handlegetdeliveriesApi = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.drivercompletetrip, requestData);
      if (res.data.success) {
        setLoding(false);
        const driverTrips = res.data.drivertrips;

        // Filter trips where tripstatus is "1"
        const activeTrips = driverTrips.filter(
          (trip) => trip.tripstatus != "1"
        );

        // console.log('Number of trips with status "1":', activeTrips.length);
        setdeliverisData(activeTrips.length);
      } else {
        setLoding(false);
      }
    } catch (err) {
      setLoding(false);
      console.log("error", err);

      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  const drivercurentTripnApi = async () => {
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.drivercurrenttrip, requestData);
      // console.log("DriverData", "@@@@@@@@@@@@");
      if (res.data.success) {
        // console.log("success", "@@@@@@@@@@@@drivercurrenttrip", res.data.drivertrips);
        setcurentData(res.data.drivertrips);
        // setloding(false);
        // navigation.navigate("DrawerScreen");
        // await storeData("DriverData", res.data.driver);
      } else {
        // console.log("success", "@@@@@@@@@@@@drivercurrenttrip", res.data);
      }
    } catch (err) {
      console.log("error", err);

      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  useEffect(() => {
    drivertrip();
    driverpretripp();
    handlegetdeliveriesApi();
    drivercurentTripnApi();
  }, []);
  useFocusEffect(
    useCallback(() => {
      // Clear trips data when screen is focused
      setLoding(true);
      setpreTrips([]);
      setTrips([]);
      setcurentData([]);

      // Fetch new data
      drivertrip();
      driverpretripp();
      handlegetdeliveriesApi();
      drivercurentTripnApi();

      console.log("useFocusEffect triggered");
    }, [])
  );

  const progress = useSharedValue(0);
  const onPressPagination = (index) => {
    ref.current?.scrollTo({
      count: index - progress.valueOf,
      animated: true,
    });
  };
  const formatDate = (dateString) => {
    if (dateString) {
      // Extract year, month, and day from the string "YYYY-MM-DD"
      const [year, month, day] = dateString.split("-");
      // Format as MM/DD/YY
      return `${month}-${day}-${year.slice(2)}`;
    }
    return "";
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      {loading && <Loader />}
      <View style={styles.container}>
        <TouchableOpacity
          style={{ position: "absolute", left: 24 }}
          onPress={() => navigation.openDrawer()}
        >
          <Image source={IMAGES.menu} style={styles.menu} />
        </TouchableOpacity>
        <Image
          source={IMAGES.logo}
          style={{ height: 45, width: 45, position: "absolute", right: 24 }}
        />
        <Text style={styles.ktm}>KTM Logistics</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <Text style={styles.josh}>
          Welcome,{" "}
          <Text style={{ color: Colors.primary }}>{driverdata.firstname}</Text>
        </Text>
        <View style={styles.tcontainer}>
          <View style={styles.trip}>
            <Text
              style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}
            >
              Completed Trips
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={styles.eight}>
                {deliverisData ? deliverisData : 0}
              </Text>
              <Image source={IMAGES.right} style={{ height: 40, width: 40 }} />
            </View>
          </View>
          <View style={styles.earnings}>
            <Text
              style={{ color: Colors.white, fontSize: 13, fontFamily: Medium }}
            >
              Earnings
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={styles.dol}>
                $
                {driverdata?.totalincome
                  ? Number(driverdata.totalincome).toFixed(2)
                  : "0.00"}
              </Text>
              <Image source={IMAGES.dollar} style={{ height: 38, width: 38 }} />
            </View>
          </View>
        </View>

        {pretrips.length > 0 && (
          <FlatList
            bounces={false}
            data={pretrips}
            ListEmptyComponent={() => {
              return (
                <Vector
                  discriprion={"There is no trip on your right now."}
                  titile={"No Current Trip Yet!"}
                />
              );
            }}
            renderItem={({ item, index }) => {
              return (
                <View style={styles.jordancontainer}>
                  {/* <TouchableOpacity
                    onPress={() =>
                      navigation.navigate("MapViewScreen", { item: item })
                    }
                    style={styles.jordan}
                  > */}
                  <View style={styles.jordan}>
                    <Text style={styles.jordantext}>
                      {item?.clientname?.clientname || "No Client"}
                    </Text>
                    <Text style={styles.id}>{"#ktm" + item.uniquetripid}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        console.log("====");
                        navigation.navigate("PreeMap", { item: item });
                      }}
                      style={{
                        position: "absolute",
                        right: 100,
                        top: 5,
                      }}
                    >
                      <Image
                        source={IMAGES.map}
                        style={{ height: 50, width: 30 }}
                      />
                    </TouchableOpacity>
                    <View
                      style={[
                        styles.encontainer,
                        {
                          backgroundColor:
                            item.tripstatus == 0
                              ? "#0000ff1a"
                              : item.tripstatus == 1
                              ? "#e7772c1a"
                              : "#2ab3001a",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.entext,
                          {
                            color:
                              item.tripstatus == 0
                                ? "#0000ff"
                                : item.tripstatus == 1
                                ? "#e7772c"
                                : "#2ab300",
                          },
                        ]}
                      >
                        {item.tripstatus == 0
                          ? "Pending"
                          : item.tripstatus == 1
                          ? "En Route"
                          : item.tripstatus == 2
                          ? "Deliverd"
                          : ""}
                      </Text>
                    </View>
                    <FlatList
                      data={item.stops}
                      renderItem={({ item: dataaa, index: ind }) => {
                        return (
                          <View style={styles.lcontainer}>
                            <Image
                              tintColor={
                                dataaa.stoptype == "delivery"
                                  ? Colors.green
                                  : Colors.primary
                              }
                              source={IMAGES.round}
                              style={{ height: 20, width: 20 }}
                            />
                            <Text style={styles.littletext}>
                              {dataaa.stopadress}
                            </Text>
                          </View>
                        );
                      }}
                      ItemSeparatorComponent={() => {
                        return (
                          <View>
                            <Image
                              style={{
                                height: 22,
                                width: 15,
                                left: 2.5,
                                top: 5,
                              }}
                              tintColor={Colors.black}
                              source={IMAGES.arrow}
                            />
                          </View>
                        );
                      }}
                    />
                  </View>
                  {/* </TouchableOpacity> */}
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.pickupcontainer}>
                      <Text style={styles.pickuptext}>Pick Up Date</Text>
                      <Text style={styles.jun}>{item.tripstartdate}</Text>
                    </View>
                    <View style={styles.dropcontainer}>
                      <Text style={styles.droptext}>Drop Date</Text>
                      <Text style={styles.june}>{item.tripenddate}</Text>
                    </View>
                    <View style={styles.buttonContainer}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate("TripDetailsTab", { item: item })
                        }
                        style={styles.messageButton}
                      >
                        <Text style={styles.messageText}>Trip Details</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.callButton}
                        onPress={() =>
                          navigation.navigate("OdometerMiles", { item: item })
                        }
                        // onPress={() => navigation.navigate("OdometerMiles",{tripid:trips.length > 0 ? trips[2]._id : 1})}
                        // onPress={() =>    navigation.navigate("MapViewScreen", { item: trips[2]})}
                      >
                        <Text style={styles.callText}>Start Trip</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            }}
            ListHeaderComponent={() => (
              <Text style={styles.current}>Current Trip</Text>
            )}
          />
        )}
        {curruntData.length > 0 && (
          <FlatList
            bounces={false}
            data={curruntData}
            keyExtractor={(item, index) => item._id || index.toString()}
            ListEmptyComponent={() => {
              return (
                <Vector
                  discriprion={"There is no trip on your right now."}
                  titile={"No Current Trip Yet!"}
                />
              );
            }}
            ListHeaderComponent={() => (
              <Text style={styles.current}>Current Trip</Text>
            )}
            renderItem={({ item, index }) => {
              return (
                <View style={styles.jordancontainer}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate("MapViewScreen", { item: item })
                    }
                    style={styles.jordan}
                  >
                    <Text style={styles.jordantext}>
                      {item.clientname.clientname}
                      {/* {trips.length > 0 ? trips[2]?.clientname : "No client name"}0 */}
                    </Text>
                    <Text style={styles.id}>{"#ktm" + item.uniquetripid}</Text>
                    <View
                      style={[
                        styles.encontainer,
                        {
                          backgroundColor:
                            item.tripstatus == 0
                              ? "#0000ff1a"
                              : item.tripstatus == 1
                              ? "#e7772c1a"
                              : "#2ab3001a",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.entext,
                          {
                            color:
                              item.tripstatus == 0
                                ? "#0000ff"
                                : item.tripstatus == 1
                                ? "#e7772c"
                                : "#2ab300",
                          },
                        ]}
                      >
                        {item.tripstatus == 0
                          ? "Pending"
                          : item.tripstatus == 1
                          ? "En Route"
                          : item.tripstatus == 2
                          ? "Deliverd"
                          : ""}
                      </Text>
                    </View>
                    <FlatList
                      data={item.stops}
                      renderItem={({ item: dataaa, index: ind }) => {
                        // console.log('-0-0-0-00-', dataaa);

                        return (
                          <View style={styles.lcontainer}>
                            <Image
                              tintColor={
                                dataaa.stoptype == "delivery"
                                  ? Colors.green
                                  : Colors.primary
                              }
                              source={IMAGES.round}
                              style={{ height: 20, width: 20 }}
                            />
                            <Text style={styles.littletext}>
                              {dataaa.stopadress}
                            </Text>
                          </View>
                        );
                      }}
                      ItemSeparatorComponent={() => {
                        return (
                          <View>
                            <Image
                              style={{
                                height: 22,
                                width: 15,
                                left: 2.5,
                                top: 5,
                              }}
                              tintColor={Colors.black}
                              source={IMAGES.arrow}
                            />
                          </View>
                        );
                      }}
                    />
                  </TouchableOpacity>
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.pickupcontainer}>
                      <Text style={styles.pickuptext}>Pick Up Date</Text>
                      <Text style={styles.jun}>{item.tripstartdate}</Text>
                    </View>
                    <View style={styles.dropcontainer}>
                      <Text style={styles.droptext}>Drop Date</Text>
                      <Text style={styles.june}>{item.tripenddate}</Text>
                    </View>
                    <View style={{ marginTop: 20 }}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate("TripDetailsTab", { item: item })
                        }
                        style={styles.messageButton}
                      >
                        <Text
                          style={[styles.messageText, { alignSelf: "center" }]}
                        >
                          Trip Details
                        </Text>
                      </TouchableOpacity>
                      {/* <TouchableOpacity
                          style={styles.callButton}
                          onPress={() =>
                            navigation.navigate("OdometerMiles", { item: item })
                          }
                        // onPress={() => navigation.navigate("OdometerMiles",{tripid:trips.length > 0 ? trips[2]._id : 1})}
                        // onPress={() =>    navigation.navigate("MapViewScreen", { item: trips[2]})}
                        >
                          <Text style={styles.callText}>Start Trip</Text>
                        </TouchableOpacity> */}
                    </View>
                  </View>
                </View>
              );
            }}
          />
        )}
        {/* </>
        )} */}

        <Text style={[styles.current]}>Planned Trip</Text>
        <View>
          {/* <Carousel
            loop
            width={width}
            height={width / 1.4}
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
              <TouchableOpacity
                activeOpacity={1}
                onPress={() =>
                  navigation.navigate("TripDetails", { item: item })
                }
                style={[
                  styles.carouselItem,
                  {
                    backgroundColor:
                      index == 1
                        ? Colors.yellow
                        : index == 2
                          ? Colors.darkblue
                          : Colors.purple,
                  },
                ]}
              >
                <Image
                  source={IMAGES.transparentTruck}
                  style={{
                    height: 250,
                    width: 300,
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                  }}
                />
                <View
                  style={{
                    flexDirection: "row",
                    // justifyContent: "space-between",
                  }}
                >
                  <Text style={styles.client}>Client Name</Text>
                  <Text style={styles.date}>Trip Date</Text>
                </View>

                <View style={styles.clientname}>
                  <Text style={styles.clienttext}>{item.clientname}</Text>
                  <Text style={styles.tripstart}>
                    {item.tripstartdate} to {item.tripenddate}
                  </Text>
                </View>
                <Text style={styles.loc}>Location</Text>
                <FlatList
                  data={item.stops}
                  renderItem={({ item: dataaa, index: ind }) => {
                    return (
                      <View style={styles.lcontainer}>
                        <Image
                          tintColor={Colors.white}
                          source={
                            ind === 0 || ind === item.stops.length - 1
                              ? IMAGES.roundlocation
                              : IMAGES.round
                          }
                          style={{ height: 20, width: 20 }}
                        />
                        <Text style={styles.stopadd}>{dataaa.stopadress}</Text>
                      </View>
                    );
                    // renderItem={({ item, index }) => {
                    //   return (
                    //     <>
                    //       <View style={styles.stopcontainer}>
                    //         <Image
                    //           style={styles.stopimage}
                    //           source={index == 0 ? IMAGES.round : IMAGES.location}
                    //         />
                    //         <Text style={styles.stopadd}>{item.stopadress}</Text>
                    //       </View>
                    //     </>
                    //   );
                  }}
                />
              </TouchableOpacity>
            )}
          /> */}
          {trips.length > 0 ? (
            <>
              <Carousel
                loop
                width={width}
                height={width / 1.2}
                autoPlay={true}
                data={trips}
                scrollAnimationDuration={1000}
                autoPlayInterval={1500}
                onSnapToItem={handleSnapToItem}
                // mode="parallax"
                modeConfig={{
                  parallaxScrollingScale: 0.9,
                  parallaxScrollingOffset: 65,
                  //  parallaxAdjacentItemScale: 0.75, // 👈 Add this (default missing)
                }}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() =>
                      navigation.navigate("TripDetails", { item: item })
                    }
                    style={[
                      styles.carouselItem,
                      {
                        backgroundColor:
                          index == 1
                            ? Colors.yellow
                            : index == 2
                            ? Colors.darkblue
                            : Colors.purple,
                      },
                    ]}
                  >
                    <Image
                      source={IMAGES.transparentTruck}
                      style={{
                        height: 250,
                        width: 300,
                        position: "absolute",
                        bottom: 0,
                        right: 0,
                      }}
                    />
                    <View style={{ flexDirection: "row" }}>
                      <Text style={styles.client}>Client Name</Text>
                      <Text style={styles.date}>Trip Date</Text>
                    </View>

                    <View style={styles.clientname}>
                      <Text style={styles.clienttext}>
                        {item.clientname.clientname}
                      </Text>
                      <Text style={styles.tripstart}>
                        {item.tripstartdate} to {item.tripenddate}
                      </Text>
                    </View>
                    <Text style={styles.loc}>Location</Text>
                    <FlatList
                      data={item.stops}
                      renderItem={({ item: dataaa, index: ind }) => {
                        return (
                          <View style={styles.lcontainer}>
                            <Image
                              tintColor={Colors.white}
                              source={
                                ind === 0 || ind === item.stops.length - 1
                                  ? IMAGES.roundlocation
                                  : IMAGES.round
                              }
                              style={{ height: 20, width: 20 }}
                            />
                            <Text style={styles.stopadd}>
                              {dataaa.stopadress}
                            </Text>
                          </View>
                        );
                      }}
                      ListEmptyComponent={() => (
                        <Text
                          style={{
                            color: Colors.gray,
                            textAlign: "center",
                            padding: 20,
                          }}
                        >
                          No stops available.
                        </Text>
                      )}
                    />
                  </TouchableOpacity>
                )}
              />
              {/* <View style={{ marginBottom: 20 }} />  */}
            </>
          ) : (
            <Vector
              discriprion={"There is no trip on your right now."}
              titile={"No Plan Trip Yet!"}
            />
          )}
          {/* <View style={styles.pagination}>
            {trips.map((_, index) => (
              <View
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: 15,
                  marginHorizontal: 5,
                  borderWidth: index === activeIndex ? 2 : 0,
                  borderColor:
                    index === activeIndex ? Colors.primary : Colors.gray,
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
          </View> */}
        </View>
        {/* <View style={{ marginBottom: 20 }} /> */}
        {/* <View style={{ marginBottom: 20 }} /> */}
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
    paddingBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    //  marginHorizontal:20
    marginTop: 20,
  },
  messageButton: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    // paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 40,
    justifyContent: "center",
  },
  messageText: {
    color: Colors.primary,
    fontSize: 15,
    fontFamily: SemiBold,
  },
  callButton: {
    backgroundColor: Colors.primary,
    borderRadius: 5,
    paddingHorizontal: 30,
    height: 40,
    justifyContent: "center",
  },
  callText: {
    color: Colors.white,
    fontSize: 15,
    fontFamily: SemiBold,
  },
  container: {
    flexDirection: "row",
    marginTop: Platform.OS == "android" && 40,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor:'red',
    height: 60,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.gray1,
    marginBottom: 20,
  },
  menu: {
    height: 30,
    width: 30,
    alignSelf: "center",
    alignItems: "center",
    transform: [{ rotate: "180deg" }],
    resizeMode: "stretch",
  },
  ktm: {
    fontSize: 16,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  josh: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
    paddingHorizontal: 24,
  },
  earnings: {
    backgroundColor: "#2AB300",
    padding: 10,
    borderRadius: 7,
    width: "45%",
  },
  tcontainer: {
    flexDirection: "row",
    marginHorizontal: 24,
    justifyContent: "space-between",
    marginTop: 10,
  },
  trip: {
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 7,
    width: "45%",
  },
  dol: {
    color: Colors.white,
    fontSize: 18,
    fontFamily: SemiBold,
    top: 10,
  },
  next: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    marginHorizontal: 24,
    marginTop: 15,
  },
  nextstop: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  july: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
  },
  flagcontainer: {
    flexDirection: "row",
    alignItems: "center",
    width: 237,
    marginTop: 10,
  },
  nepal: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    paddingLeft: 10,
  },
  current: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
    paddingHorizontal: 24,
    marginTop: 20,
  },
  jordancontainer: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    // paddingHorizontal: 20,
    paddingBottom: 15,
    marginTop: 20,
    overflow: "hidden",
    marginBottom: 20,
  },
  jordan: {
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    borderColor: Colors.border,
    paddingBottom: 10,
    backgroundColor: "#FAFBFE",
    paddingTop: 15,
  },
  jordantext: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
  },
  id: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.primary,
    marginTop: 5,
  },
  eight: {
    color: Colors.white,
    fontSize: 20,
    fontFamily: SemiBold,
    top: 10,
  },
  encontainer: {
    position: "absolute",
    right: 20,
    top: 15,

    padding: 8,
    borderRadius: 5,
  },
  entext: {
    fontSize: 13,
    fontFamily: Regular,
    color: "#E7772C",
  },
  lcontainer: {
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
  },
  littletext: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    paddingLeft: 10,
    width: widthPercentageToDP(72),
  },
  united: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    paddingLeft: 10,
    width: widthPercentageToDP(72),
  },
  pickupcontainer: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 10,
  },
  pickuptext: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  jun: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
  },
  dropcontainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  droptext: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  plan: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
    paddingHorizontal: 24,
  },
  june: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
  },
  client: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.white,
  },
  date: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.white,
    marginLeft: 53,
  },
  clientname: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  clienttext: {
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.white,
  },
  tripstart: {
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.white,
  },
  loc: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.white,
    marginTop: 15,
  },
  stopcontainer: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  stopimage: {
    tintColor: Colors.white,
    height: 20,
    width: 20,
  },
  stopadd: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.white,
    paddingLeft: 10,
  },
});
