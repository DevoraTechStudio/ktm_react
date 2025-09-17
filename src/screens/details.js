
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View, FlatList, ScrollView, Linking } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { Medium, Regular, SemiBold } from '../constant/styles'
import { IMAGES } from '../constant/images'

const locationsData = [
  {
    id: '1',
    title: 'Walmart Center',
    subtitle: '8hwt+XHW Beni Nepal',
    contactName: 'Albert Dera',
    tripDate: 'July 8',
    appointmentTime: '15:45',
    expanded: true,
  },
  {
    id: '2',
    title: 'Amazon Warehouse',
    subtitle: '8GHR+6C Beni, Nepal',
    contactName: 'John Doe',
    tripDate: 'July 10',
    appointmentTime: '16:45',
    expanded: false,
  },
  {
    id: '3',
    title: 'PepsiCo',
    subtitle: '7ffc+8W Beni, Nepal',
    contactName: 'Jane Smith',
    tripDate: 'July 12',
    appointmentTime: '17:45',
    expanded: false,
  },
];

const Details = ({ route, navigation }) => {
  const { data } = route.params;
  const [locations, setLocations] = useState(data.stops);
  console.log('data', data);

  const toggleExpand = (id) => {
    setLocations(locations.map(item => item._id === id ? { ...item, expanded: !item.expanded } : item));
  };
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
    const fullDateTime = `${year}-${month}-${day} ${hours}:${minutes}`; // "2024-11-21 05:38:30"
    return fullDateTime;
  };
  const renderItem = ({ item }) => {
    return (
      <View style={styles.locationContainer}>
        <TouchableOpacity onPress={() => toggleExpand(item._id)} style={styles.locationHeader}>
          <View style={{ borderBottomWidth: 0, paddingBottom: 15, borderBottomColor: Colors.border }}>
            <Text style={styles.locationTitle}>{item.customername}</Text>
            <Text style={styles.locationSubtitle}>{item.stopadress}</Text>
            <Image
              source={IMAGES.down}
              style={[
                styles.collapseIcon,
                { transform: [{ rotate: item.expanded ? '0deg' : '270deg' }] }
              ]}
            />
          </View>
        </TouchableOpacity>
        {item.expanded && (
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, paddingBottom: 15, borderBottomColor: Colors.border }}>
              <Text style={styles.contactName}>Contact Name</Text>
              <Text style={styles.contactDetail}>{item.contactname}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, paddingBottom: 15, borderBottomColor: Colors.border }}>
              <Text style={styles.tripDate}>Trip Date</Text>
              <Text style={styles.tripDetail}>{item.appointmenttime}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 15 }}>
              <Text style={styles.Appointment}>Appointment Time</Text>
              <Text style={styles.AppointmentTime}>{item?.stopdatetime ? item.stopdatetime : '-'}</Text>
              {/* <Text style={styles.AppointmentTime}>{item.stopdatetime ? Timeformate(item.stopdatetime) : '-'}</Text> */}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Trip Details"}
      />
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.header}>
            {/* <Text style={styles.title}>Ruan</Text> */}
            <Text style={styles.title}>{data.clientname.clientname}</Text>
            <Text style={styles.subtitle}>{'#Ktm' + data.uniquetripid}</Text>
            <View style={styles.status}>
              <Text style={styles.statusText}>{data.tripstatus == 0
                ? "Pending"
                : data.tripstatus == 1
                  ? "En Route"
                  : data.tripstatus == 2
                    ? "Deliverd"
                    : ""}</Text>
            </View>


            <FlatList
              data={locations}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
            />
          </View>

          <View style={styles.managerContainer}>
            <Text style={styles.managerTitle}>Manager Name</Text>
            <Text style={styles.managerName}>{data.manager.firstname}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={() => navigation.navigate("Message", { item: data.manager })}
              style={styles.messageButton}>
              <Text style={styles.messageText}>Message</Text>
            </TouchableOpacity>
            <TouchableOpacity

              onPress={() => {
                const phoneNumber = data.manager.phonenumber;
                Linking.openURL(`tel:${phoneNumber}`);
              }}
              style={styles.callButton}>
              <Text style={styles.callText}>Call</Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Details

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    paddingBottom: 15,
    marginTop: 30,
    overflow: 'hidden',
    // borderBottomWidth:1,
    // borderBottomColor:Colors.border
  },
  header: {
    paddingHorizontal: 20,
    // borderColor: Colors.border,
    paddingBottom: 10,
    backgroundColor: Colors.litegray,
    paddingTop: 15,
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    // borderWidth:1,
    // borderColor:Colors.border,
    paddingBottom: 20
  },
  title: {
    fontSize: 15,
    fontFamily: Medium,
    color: Colors.black,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.primary,
  },
  status: {
    position: 'absolute',
    right: 20,
    top: 15,
    backgroundColor: '#FBF2E5',
    padding: 8,
    borderRadius: 5
  },
  statusText: {
    fontSize: 13,
    fontFamily: Regular,
    color: '#FFA500',
  },
  locationContainer: {
    backgroundColor: Colors.darkgray,
    // marginHorizontal:20,
    paddingHorizontal: 20,
    borderColor: Colors.border,
    paddingVertical: 10,
    marginTop: 15,
    borderRadius: 5
  },

  locationTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  locationSubtitle: {
    fontSize: 13,
    fontFamily: Regular,
    color: Colors.black,
    marginTop: 8
  },
  collapseIcon: {
    height: 24,
    width: 24,
    position: 'absolute',
    right: 1,
    top: 5,
  },
  contactName: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
    marginTop: 15,
  },
  contactDetail: {
    fontSize: 13,
    fontFamily: SemiBold,
    color: Colors.black,
    marginTop: 15,
  },
  tripDate: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
    marginTop: 15,
  },
  tripDetail: {
    fontSize: 13,
    fontFamily: SemiBold,
    color: Colors.black,
    marginTop: 15,
  },
  Appointment: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
    marginTop: 15,
  },
  AppointmentTime: {
    fontSize: 13,
    fontFamily: SemiBold,
    color: Colors.black,
    marginTop: 15,
  },
  managerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  managerTitle: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  managerName: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20
  },
  messageButton: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderWidth: 1,
    borderColor: Colors.border,

  },
  messageText: {
    color: Colors.primary,
    fontSize: 15,
    fontFamily: SemiBold,

  },
  callButton: {
    backgroundColor: Colors.primary,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 50,
  },
  callText: {
    color: Colors.white,
    fontSize: 15,
    fontFamily: SemiBold,
  },
});
