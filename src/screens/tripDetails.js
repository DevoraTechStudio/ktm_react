import React from "react";
import {
  Image,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import { blue } from "react-native-reanimated/lib/typescript/Colors";
import { widthPercentageToDP } from "react-native-responsive-screen";

const TripDetails = ({ navigation, route }) => {
  const { item } = route.params;

  const deliveries = [
    {
      id: "1",
      name: item.clientname,
      tripId: "#" + item._id,
      locations: item.stops,
      // locations: [item.stops[0].stopadress, item.stops[1].stopadress,item?.stops[2]?.stopadress],
      invoiceNo: item.truckinfo.truckmake,
      invoiceSubmitted: item.trailerinfo.trailermake,
      trailertype: item.temperature ? "refrigerator" : "non-refrigerator",
      drivername: item.drivername.firstname + item.drivername.lastname,
      tenderconfirmation: IMAGES.eye,
      tenderDownload: IMAGES.download,
      tripStartDate: item.tripstartdate,
      tripEndDate: item.tripenddate,
      route:
        item.tripstatus == 0
          ? "Pending"
          : item.tripstatus == 1
          ? "En Route"
          : item.tripstatus == 2
          ? "Deliverd"
          : "",
    },
    // {
    //   id: "1",
    //   name: item.clientname,
    //   tripId: '#'+item._id,
    //   locations: [item.stops[0].stopadress, item.stops[1].stopadress],
    //   invoiceNo: item.truckinfo,
    //   invoiceSubmitted: item.trailerinfo,
    //   trailertype: item._id,
    //   drivername: item.drivername,
    //   tenderconfirmation: IMAGES.eye,
    //   tenderDownload: IMAGES.download,
    //   tripStartDate: item.tripstartdate,
    //   tripEndDate: item.tripenddate,
    //   route: "En Route",
    // },
  ];

  const renderDelivery = ({ item, index }) => (
    <View
      style={{
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 30,
        overflow: "hidden",
        marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0,
      }}
    >
      <View
        style={{
          borderBottomWidth: 1,
          paddingHorizontal: 20,
          borderColor: Colors.border,
          paddingBottom: 10,
          backgroundColor: Colors.litegray,
          paddingTop: 15,
        }}
      >
        {/* <TouchableOpacity onPress={() => navigation.navigate("Order")}> */}
        <TouchableOpacity >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.black,
              }}
            >
              {item.name}
            </Text>
            <View
              style={{
                height: 34,
                width: 87,
                justifyContent: "center",
                backgroundColor:
                  item.route === "En Route" ? "#FBF2E5" : "#E1EFE5",
                borderRadius: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: Regular,
                  color: item.route === "En Route" ? "#FFA500" : "#008000",
                  alignSelf: "center",
                }}
              >
                {item.route}
              </Text>
            </View>
          </View>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.primary,
              // top: -9,
            }}
          >
            {item.tripId}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <View>
            <FlatList
                        data={item.locations}
                        renderItem={({ item: dataaa, index: ind }) => {
                          return (
                            <View style={styles.lcontainer}>
                              <Image
                                source={
                                  ind === 0 || ind === item.locations.length - 1
                                    ? IMAGES.roundlocation
                                    : IMAGES.round
                                }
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
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>Truck Info</Text>
          <Text style={styles.txt}>{item.invoiceNo}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Trailer Info</Text>
          <Text style={styles.txt}>{item.invoiceSubmitted}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Trailer Type</Text>
          <Text style={styles.txt}>{item.trailertype}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Driver Name</Text>
          <Text style={styles.txt}>{item.drivername}</Text>
        </View>
        <View style={[styles.view, {}]}>
          <Text style={styles.txt1}>Tender Confirmation</Text>
          <TouchableOpacity
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              left: 45,
              marginTop: -10,
            }}
          >
            <Image
              style={{ height: 16, width: 16, alignSelf: "center" }}
              tintColor={Colors.black}
              source={item.tenderconfirmation}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              height: 30,
              width: 30,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: Colors.border,
              justifyContent: "center",
              backgroundColor: Colors.primary,
              marginTop: -10,
            }}
          >
            <Image
              style={{ height: 17, width: 17, alignSelf: "center" }}
              tintColor={Colors.white}
              source={item.tenderDownload}
            />
          </TouchableOpacity>
        </View>
        {/* <View style={styles.view}>
          <Text style={styles.txt1}>Driver Name</Text>
          <Text style={styles.txt}>{item.drivername}</Text>
        </View> */}
        <View style={styles.view}>
          <Text style={styles.txt1}>Trip Start Date</Text>
          <Text style={styles.txt}>{item.tripStartDate}</Text>
        </View>
        <View style={[styles.view, { borderBottomWidth: 0 }]}>
          <Text style={styles.txt1}>Trip End Date</Text>
          <Text style={styles.txt}>{item.tripEndDate}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Trip Details"} />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

export default TripDetails;

const styles = StyleSheet.create({
  txt: {
    fontSize: 13,
    fontFamily: Regular,
    color: Colors.black,
  },
  txt1: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  view: {
    flexDirection: "row",
    marginTop: 18,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 12,
    alignItems: "center",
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
});
