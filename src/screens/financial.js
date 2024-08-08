import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { IMAGES } from "../constant/images";
import { Medium, Regular } from "../constant/styles";
import { PieChart } from "react-native-gifted-charts";

const Financial = () => {
  const options = [
    { id: 1, name: "Ruan", color: "#5891AD" },
    { id: 2, name: "Allen Lund", color: "#FF6F31" },
    { id: 3, name: "TQL", color: "#004561" },
    { id: 4, name: "Other", color: "#1C7685" },
  ];
  const pieData = [
    { value: 54, color: "#5891AD", text: "20%" },
    { value: 80, color: "#FF6F31", text: "25%" },
    { value: 60, color: "#004561", text: "5%" },
    { value: 50, color: "#1C7685", text: "2%" },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <ScrollView>
        <Header back title={"Financial Dashboard"} />
        <View style={styles.earningContainer}>
          <Text style={styles.earningText}>Total Earning</Text>
          <View style={styles.earningAmountContainer}>
            <Text style={styles.earningAmount}>$20,789.45</Text>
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
          <Text style={styles.statValue}>6,434mi</Text>
        </View>

        <View style={styles.statContainer}>
          <Text style={styles.statTitle}>Average Rate</Text>
          <Text style={styles.statValue}>$3.34/mi</Text>
        </View>

        <View style={styles.statContainer}>
          <Text style={styles.statTitle}>Full</Text>
          <Text style={styles.statValue}>4,938mi</Text>
        </View>

        <View style={[styles.statContainer, { borderBottomWidth: 0 }]}>
          <Text style={styles.statTitle}>Empty</Text>
          <Text style={styles.statValue}>1,498mi</Text>
        </View>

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
              data={pieData}
            />
          </View>
          {/* <Image style={styles.graphImage} source={IMAGES.graph} /> */}

          <View style={styles.optionsContainer}>
            {options.map((option) => (
              <View style={{ flexDirection: "row" }}>
                <View
                  key={option.id}
                  style={[styles.option, { borderColor: option.color }]}
                >
                  <View
                    style={[styles.dot, { backgroundColor: option.color }]}
                  />
                </View>
                <Text style={styles.optionText}>{option.name}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ marginHorizontal: 24, marginTop: 24, marginBottom: 50 }}>
          <Text
            style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}
          >
            By Trip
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
                  65489513
                </Text>
                <Text
                  style={{
                    fontFamily: Medium,
                    fontSize: 13,
                    color: Colors.gray7,
                    marginTop: 5,
                  }}
                >
                  Allen Lund
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 15,
                  color: Colors.black,
                }}
              >
                $1,304.00
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                marginTop: 8,
                borderBottomWidth: 1,
                paddingBottom: 15,
                borderBlockColor: Colors.border,
              }}
            >
              <Image
                style={{ height: 20, width: 20 }}
                tintColor={Colors.roundblue}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Chicago, IL
              </Text>
              <Image
                style={[styles.arrow, { transform: [{ rotate: "270deg" }] }]}
                source={IMAGES.arrow}
                tintColor={Colors.black}
              />
              <Image
                style={{ height: 20, width: 20, marginLeft: 10 }}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Austin, TX
              </Text>
            </View>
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
                  R383392
                </Text>
                <Text
                  style={{
                    fontFamily: Medium,
                    fontSize: 13,
                    color: Colors.gray7,
                    marginTop: 5,
                  }}
                >
                  Ruan
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 15,
                  color: Colors.black,
                }}
              >
                $850.00
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                marginTop: 8,
                borderBottomWidth: 1,
                paddingBottom: 15,
                borderBlockColor: Colors.border,
              }}
            >
              <Image
                style={{ height: 20, width: 20 }}
                tintColor={Colors.roundblue}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Miami, FL
              </Text>
              <Image
                style={[styles.arrow, { transform: [{ rotate: "270deg" }] }]}
                source={IMAGES.arrow}
                tintColor={Colors.black}
              />
              <Image
                style={{ height: 20, width: 20, marginLeft: 10 }}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Des Moines, IA
              </Text>
            </View>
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
                  0038483
                </Text>
                <Text
                  style={{
                    fontFamily: Medium,
                    fontSize: 13,
                    color: Colors.gray7,
                    marginTop: 5,
                  }}
                >
                  TQL
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 15,
                  color: Colors.black,
                }}
              >
                $850.00
              </Text>
            </View>
            <View style={{ flexDirection: "row", marginTop: 8 }}>
              <Image
                style={{ height: 20, width: 20 }}
                tintColor={Colors.roundblue}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Dubuque, IA
              </Text>
              <Image
                style={[styles.arrow, { transform: [{ rotate: "270deg" }] }]}
                source={IMAGES.arrow}
                tintColor={Colors.black}
              />
              <Image
                style={{ height: 20, width: 20, marginLeft: 10 }}
                source={IMAGES.round}
              />
              <Text
                style={{
                  fontFamily: Medium,
                  fontSize: 13,
                  paddingLeft: 10,
                  color: Colors.black,
                }}
              >
                Cambridge, Ma
              </Text>
            </View>
          </View>
        </View>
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
    height: 339,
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
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 24,
    // padding:10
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
});
