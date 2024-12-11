import {
  Alert,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { PieChart } from "react-native-gifted-charts";
import { getData } from "../utils/storeData";
import api from "../api/apiCall";
import apiConstant from "../api/apiConstant";
import axios from "axios";
import { widthPercentageToDP } from "react-native-responsive-screen";
import Loader from "../componets/loder";
import Modal from "react-native-modal";

const Financial = () => {
  const [loading, setLoding] = useState(true);
  const [data, setData] = useState("");
  const [cpmplatedata, setcomplateData] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const financialdeshboard = async (type) => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    // console.log("DriverData", DriverData);

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      // filter: type
    };
    try {
      const res = await api.financial(requestData);

      if (res.data.success) {
        console.log("resresresres", res.data);
        setData(res.data);
        setLoding(false);
        // setTrips(res.data.drivertrips);
      } else {
        setLoding(false);
      }
    } catch (err) {
      setLoding(false);
      console.log("error", err);
    }
  };
  const drivercompletetrip = async () => {
    // setLoding(true);
    const DriverData = await getData("DriverData");

    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
    };
    try {
      const res = await axios.post(apiConstant.drivercompletetrip, requestData);
      console.log(res.data.drivertrips[0], "@handlegetdeliveriesApi");
      if (res.data.success) {
        const driverTrips = res.data.drivertrips;
        const activeTrips = driverTrips.filter(
          (trip) => trip.tripstatus != "1"
        );
        // console.log("handlegetdeliveriesApi", res.data);
        setcomplateData(activeTrips);
        // setLoding(false);
      } else {
      }
    } catch (err) {
      // setLoding(false);
      console.log("error", err);

      if (axios.isAxiosError(err)) {
        Alert.alert("Please check your internet connection.");
      } else {
        Alert.alert("An unexpected error occurred.");
      }
    }
  };
  const totalRate =
    data?.tripsclient?.reduce(
      (total, client) => total + client.totalProductRate,
      0
    ) || 0;
  // const dataaaaaa = {
  //   success: true,
  //   message: "Successfully found trips",
  //   tripsclient: [
  //     {
  //       clientName: "ktm1",
  //       clientcolor: "red",
  //       totalProductRate: 451,
  //     },
  //     {
  //       clientName: "ktm2dsvs",
  //       clientcolor: "yellow",
  //       totalProductRate: 400,
  //     },
  //     {
  //       clientName: "ktm3",
  //       clientcolor: "green",
  //       totalProductRate: 101,
  //     },
  //     {
  //       clientName: "ktm4qwdf",
  //       clientcolor: "#5685d2",
  //       totalProductRate: 198,
  //     },
  //     {
  //       clientName: "ktm3",
  //       clientcolor: "green",
  //       totalProductRate: 101,
  //     },
  //     {
  //       clientName: "ktm4",
  //       clientcolor: "#5685d2",
  //       totalProductRate: 198,
  //     },
  //   ],
  //   MilesDriven: 0.6561677760000001,
  //   AverageRate: 1524.0004714891697,
  // };
  const pieDataaaaaaa =
    data?.tripsclient?.map((client) => ({
      value: client.totalProductRate,
      color: client.clientcolor,
      text: `${((client.totalProductRate / totalRate) * 100).toFixed(2)}%`,
      clientName: client.clientName,
    })) || [];
  useEffect(() => {
    financialdeshboard();
    drivercompletetrip();
  }, []);
  const toggleModal = () => {

    setModalVisible(!isModalVisible);
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      {loading && <Loader />}
      <ScrollView>
        <Header
          back
          title={"Financial Dashboard"}
          Right
          onRight={() => {
            console.log("=-=-=-");
            toggleModal()
          }}
        />
        <Modal
          isVisible={isModalVisible}
          onBackdropPress={toggleModal}
          style={styles.modal}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter</Text>
              <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider}>
              <TouchableOpacity
                style={styles.row}
                onPress={() => { toggleModal(), financialdeshboard("lastweek") }}
              >
                <Text style={styles.modalAction2}>Last Week</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalDivider}>
              <TouchableOpacity

                onPress={() => { toggleModal(), financialdeshboard("lastmonth") }}
                style={styles.row}>
                <Text style={[styles.modalAction2, { bottom: 5 }]}>Last Month</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => { toggleModal(), financialdeshboard("lastyear") }}
              style={styles.row}>
              <Text style={styles.modalAction2}>Last Year</Text>
            </TouchableOpacity>
          </View>
        </Modal>

        <View style={styles.earningContainer}>
          <Text style={styles.earningText}>Total Earning</Text>
          <View style={styles.earningAmountContainer}>
            <Text style={styles.earningAmount}>${data.totleincome}</Text>
            <View style={styles.earningComparisonContainer}>
              <View style={styles.earningComparison}>
                <Image style={styles.upArrow} source={IMAGES.up} />
                <Text style={styles.earningComparisonText}>30.48%</Text>
              </View>
              <Text style={styles.comparedText}>Compared to last month</Text>
            </View>
          </View>
        </View>

        <View style={styles.statContainer}>
          <Text style={styles.statTitle}>Miles Driven</Text>
          <Text style={styles.statValue}>{Math.round(data.MilesDriven)}mi</Text>
        </View>

        <View style={styles.statContainer}>
          <Text style={styles.statTitle}>Average Rate</Text>
          <Text style={styles.statValue}>
            ${Math.round(data.AverageRate)}/mi{" "}
          </Text>
        </View>

        {/* <View style={styles.statContainer}>
          <Text style={styles.statTitle}>Full</Text>
          <Text style={styles.statValue}>4,938mi</Text>
        </View>

        <View style={[styles.statContainer]}>
          <Text style={styles.statTitle}>Empty</Text>
          <Text style={styles.statValue}>1,498mi</Text>
        </View> */}

        {pieDataaaaaaa.length > 0 && (
          <View style={styles.clientContainer}>
            <Text style={styles.clientTitle}>Client</Text>
            <View style={{ alignSelf: "center" }}>
              <PieChart
                showText
                textColor={Colors.white}
                radius={100}
                textSize={14}
                // showTextBackground
                textBackgroundRadius={20}
                data={pieDataaaaaaa}
              />
            </View>
            {/* <Image style={styles.graphImage} source={IMAGES.graph} /> */}

            <View style={styles.optionsContainer}>
              <FlatList
                data={pieDataaaaaaa}
                numColumns={3}
                contentContainerStyle={{}}
                // keyExtractor={(item) => item.id.toString()} // Ensure the id is a string
                renderItem={({ item }) => (
                  <View
                    style={{
                      flexDirection: "row",
                      marginTop: 10,
                      marginHorizontal: 10,
                    }}
                  >
                    <View style={[styles.option, { borderColor: item.color }]}>
                      <View
                        style={[styles.dot, { backgroundColor: item.color }]}
                      />
                    </View>
                    <Text style={styles.optionText}>{item.clientName}</Text>
                  </View>
                )}
              />
            </View>
          </View>
        )}
        {cpmplatedata.length > 0 ? (
          <View
            style={{ marginHorizontal: 24, marginTop: 24, marginBottom: 50 }}
          >
            <Text
              style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}
            >
              Complete Trip
            </Text>

            <View
              style={{
                borderWidth: 1,
                borderRadius: 10,
                borderColor: Colors.border,
                marginTop: 10,
                paddingHorizontal: 20,
                paddingBottom: 30,
              }}
            >
              <FlatList
                data={cpmplatedata}
                ItemSeparatorComponent={() => {
                  return (
                    <View
                      style={{
                        height: 1,
                        backgroundColor: Colors.gray2,
                        marginTop: 15,
                      }}
                    />
                  );
                }}
                renderItem={({ item, index }) => {
                  return (
                    <>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <View>
                          <Text
                            style={{
                              fontFamily: Medium,
                              fontSize: 15,
                              color: Colors.black,
                              marginTop: 15,
                            }}
                          >
                            #ktm{item.uniquetripid}
                          </Text>
                          <Text
                            style={{
                              fontFamily: Medium,
                              fontSize: 13,
                              color: Colors.gray7,
                              marginTop: 5,
                            }}
                          >
                            {item.clientname.clientname}
                          </Text>
                        </View>
                        <Text
                          style={{
                            fontFamily: Medium,
                            fontSize: 15,
                            color: Colors.black,
                          }}
                        >
                          ${item.productrate}
                        </Text>
                      </View>
                      <FlatList
                        data={item.stops}
                        renderItem={({ item: dataaa, index }) => {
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
                    </>
                  );
                }}
              />
            </View>
          </View>
        ) : (
          ""
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Financial;

const styles = StyleSheet.create({
  earningContainer: {
    height: 130,
    borderRadius: 10,
    marginTop: 20,
    paddingHorizontal: 20,
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  earningText: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.gray7,
    marginTop: 20,
  },
  earningAmountContainer: {
    height: 35,
    borderRadius: 5,
    backgroundColor: Colors.white,
  },
  earningAmount: {
    fontSize: 20,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 10,
  },
  earningComparisonContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  earningComparison: {
    height: 26,
    width: 81,
    backgroundColor: Colors.pgreen,
    flexDirection: "row",
    paddingLeft: 10,
  },
  upArrow: {
    height: 15,
    width: 15,
    marginTop: 5,
  },
  earningComparisonText: {
    fontSize: 12,
    fontFamily: Regular,
    marginLeft: 5,
    marginTop: 5,
    color: Colors.green,
  },
  comparedText: {
    marginLeft: 10,
    fontSize: 13,
    fontFamily: Regular,
    color: Colors.gray7,
    marginTop: 5,
  },
  statContainer: {
    flexDirection: "row",
    marginHorizontal: 24,
    marginTop: 15,
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  statTitle: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  statValue: {
    fontSize: 15,
    fontFamily: Regular,
    color: Colors.black,
    position: "absolute",
    right: 0,
  },
  clientContainer: {
    height: 345,
    borderWidth: 1,
    marginHorizontal: 24,
    marginTop: 24,
    borderRadius: 10,
    borderColor: Colors.border,
  },
  clientTitle: {
    marginHorizontal: 20,
    marginTop: 15,
    color: Colors.black,
    fontFamily: Medium,
  },
  graphImage: {
    height: 238,
    width: 268,
    alignSelf: "center",
  },
  optionsContainer: {
    // flexDirection: "row",
    // justifyContent: "space-between",
    // marginHorizontal: 20,
    marginTop: 15,
    // padding:10
    alignSelf: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    width: 15,
    height: 15,
    borderRadius: 13,
    paddingHorizontal: 1.5,

    // padding:10
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderColor: Colors.black,
  },
  optionText: {
    fontSize: 12,
    fontFamily: Regular,
    color: Colors.black,
    // marginRight:10
  },
  arrow: { width: 10, height: 18, marginLeft: 10 },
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
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 35,
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  closeButton: {
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -8,
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
  modalDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginVertical: 10,
    paddingBottom: 10
    // paddingVertical:10
  },
  modalContent2: {
    marginLeft: "35%",
  },
  modalAction2: {
    fontSize: 15,
    color: Colors.black,
    fontFamily: Medium,
    // paddingLeft: 10,
    // marginTop: 10,
    alignSelf: 'center'
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
