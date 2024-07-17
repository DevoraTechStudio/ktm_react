import React from 'react';
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Medium, Regular, SemiBold } from '../constant/styles';
import Header from '../componets/header';
import { Colors } from '../constant/colors';

const Notification = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Notification"} />
      <Text style={styles.headerText}>
        Today
      </Text>
      <View style={styles.notificationContainer}>
        <View style={styles.notificationHeader}>
          <View style={styles.notificationHeaderRow}>
            <Text style={styles.notificationTitle}>
              Jordan Whitt
            </Text>
            <Text style={styles.notificationTime}>
              10 min ago
            </Text>
          </View>
          <Text style={styles.orderId}>
            Order ID: #001456SDER
          </Text>
        </View>
        <View style={styles.notificationContent}>
          <View style={styles.notificationRow}>
            <Text style={styles.notificationLabel}>
              Pick Up Time
            </Text>
            <Text style={styles.notificationValue}>
              25 Jun, 2024 at 10:00 PM
            </Text>
          </View>
        </View>
      </View>
      {/* Uncomment and update the image if necessary */}
      {/* <Image source={IMAGES.no} resizeMode='stretch' style={styles.noImage} /> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  headerText: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
    marginHorizontal: 24,
    marginTop: 30,
  },
  notificationContainer: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    paddingBottom: 15,
    marginTop: 15,
    overflow: 'hidden',
  },
  notificationHeader: {
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    borderColor: Colors.border,
    paddingBottom: 10,
    backgroundColor: '#FAFBFE',
    paddingTop: 15,
  },
  notificationHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  notificationTitle: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
  },
  notificationTime: {
    fontSize: 15,
    fontFamily: Regular,
    color: Colors.border2,
  },
  orderId: {
    fontSize: 16,
    fontFamily: Medium,
    color: Colors.border1,
    marginTop: 10,
  },
  notificationContent: {
    paddingHorizontal: 20,
  },
  notificationRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-between',
  },
  notificationLabel: {
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.gray,
  },
  notificationValue: {
    fontSize: 14,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  // Uncomment and update the image styles if necessary
  // noImage: {
  //   height: 260,
  //   width: 300,
  //   alignSelf: 'center',
  //   marginTop: 150,
  // },
});

export default Notification;
