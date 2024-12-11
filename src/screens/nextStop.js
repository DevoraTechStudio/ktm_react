
import React from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import { blue } from 'react-native-reanimated/lib/typescript/Colors';


const NextStop = ({ navigation, route }) => {
  const { data } = route.params;
  // const item = data.stops[0];
  const item = data.stops.find(stop => stop.status === "0"); // Finds the first stop with status "0"

  console.log('data', data);
  const renderDelivery = ({ item, index }) => (
    <View
      style={{
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 30,
        overflow: 'hidden',
        marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0
      }}
    >
      <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: Colors.litegray, paddingTop: 15 }}>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.black,
            }}
          >
            {item.name}
          </Text>
        </View>
        <Text
          style={{
            fontSize: 15,
            fontFamily: Medium,
            color: Colors.primary,
            top: 5
          }}
        >
          {item.tripId}
        </Text>
        <View style={{ flexDirection: 'row' }}>

          <View>
            {item.locations.map((location, index) => (
              <View key={index} style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: index === 0 ? 9 : 20 }}>
                <Image tintColor={index === 0 ? Colors.roundblue : Colors.locationgreen} source={IMAGES.round} style={{ height: 20, width: 20 }} />

                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: Medium,
                    color: Colors.black,
                    paddingLeft: 10,
                    width: 250
                  }}
                >
                  {location}
                </Text>
              </View>
            ))}
          </View>
        </View>
        {/* </TouchableOpacity> */}
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>
            Customer Name
          </Text>
          <Text style={styles.txt}>
            {item.customerName}
          </Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>
            Stop Type
          </Text>
          <Text style={styles.txt}>
            {item.stopType}
          </Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>
            Appointment Date & Time
          </Text>
          <Text style={styles.txt}>
            {item.appointmentDateTime}
          </Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>
            Stop Date & Time
          </Text>
          <Text style={styles.txt}>
            {item.stopDateTime}
          </Text>

        </View>
        <View style={[styles.view, { borderBottomWidth: 0 }]}>
          <Text style={styles.txt1}>
            Notes
          </Text>
          <Text style={[styles.txt, { width: 130 }]}>
            {item.notes}
          </Text>
        </View>

      </View>
    </View>
  );
  const addLeadingZero = (num) => (num < 10 ? `0${num}` : num);
  const Timeformate = (date123) => {
    const date = new Date(date123);
    const year = date.getUTCFullYear();
    const month = addLeadingZero(date.getUTCMonth() + 1); // Months are 0-based
    const day = addLeadingZero(date.getUTCDate());
    const hours = addLeadingZero(date.getUTCHours());
    const minutes = addLeadingZero(date.getUTCMinutes());
    const seconds = addLeadingZero(date.getUTCSeconds());

    // Custom format
    const fullDateTime = year ? `${year}-${month}-${day} ${hours}:${minutes}` : '--'; // "2024-11-21 05:38:30"
    return fullDateTime;
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={item.stoptype} />

      <View
        style={{
          marginHorizontal: 24,
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 7,
          paddingBottom: 15,
          marginTop: 30,
          overflow: 'hidden',
        }}
      >
        <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: Colors.litegray, paddingTop: 15 }}>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.black,
              }}
            >
              {data?.clientname.clientname ? data?.clientname.clientname : "--"}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.primary,
              top: 5
            }}
          >
            #KTM1
          </Text>
          <View style={{ flexDirection: 'row' }}>

            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: 9 }}>
                <Image tintColor={Colors.roundblue} source={IMAGES.round} style={{ height: 20, width: 20 }} />

                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: Medium,
                    color: Colors.black,
                    paddingLeft: 10,
                    width: 250
                  }}
                >
                  {item.stopadress}
                </Text>
              </View>

            </View>
          </View>

        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>
              Customer Name
            </Text>
            <Text style={styles.txt}>
              {item.customername}
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>
              Stop Type
            </Text>
            <Text style={styles.txt}>
              {item.stoptype}
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>
              Appointment Date & Time
            </Text>
            <Text style={styles.txt}>
              {item.appointmenttime}
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>
              Stop Date & Time
            </Text>
            <Text style={styles.txt}>
              {item?.stopdatetime ? Timeformate(item?.stopdatetime) : '-'}
              {/* {item.stopdatetime ? item.stopdatetime : '--'} */}
            </Text>

          </View>
          <View style={[styles.view, { borderBottomWidth: 0 }]}>
            <Text style={styles.txt1}>
              Notes
            </Text>
            <Text style={[styles.txt, { width: 130, textAlign: 'right' }]}>
              {item.notes ? item.notes : '--'}
            </Text>
          </View>

        </View>
      </View>
    </SafeAreaView>
  );
}

export default NextStop;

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
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 10
  }
});

