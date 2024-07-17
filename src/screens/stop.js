import React, { useState } from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import DatePicker from 'react-native-date-picker';

const deliveries = [
  {
    id: '1',
    name: 'Client Name',
    tripId: 'Mathilde Langevin',
    // locations: [
    //   '8HF8+78C, Jyamrukkot 33200, Nepal',
    //   '8GFV+6C, Beni 33200, Nepal',
    // ],
    invoiceNo: 'Little Grouse Mountain, Victor,CO 80860, United States',
    invoiceSubmitted: 'No',
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    // lumperFees: 'Approve',
    // lumperFeesProof: IMAGES.eye,
    route: 'Edit',
    appointmentTime:'12/02/2015',
    checkinDate:'12/02/2015 at 14:00',
    checkoutDate:'12/02/2015 at 14:30',
  }
];

const Stop = ({ navigation }) => {
  const options = ['Booked', 'Ready', 'En Route', 'On Hold', 'Delivered', 'Invoiced', 'Paid', 'Cancelled'];
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState(new Date());

  const renderDelivery = ({ item }) => (
    <View
      style={{
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 10,
        overflow: 'hidden',
        marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0
      }}
    >
     
      <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: '#FAFBFE', paddingTop: 15 }}>
        <TouchableOpacity onPress={() => navigation.navigate('Order')}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}>
              {item.name}
            </Text>
            <View style={{ height: 34, width: 87, justifyContent: 'center', backgroundColor: item.route === 'Edit' ? '#0162B1' : '#E1EFE5', borderRadius: 5 }}>
              <Text style={{ fontSize: 15, fontFamily: SemiBold, color: item.route === 'Edit' ? '#FFFFFF' : '#008000', alignSelf: 'center' }}>
                {item.route}
              </Text>
            </View>
          </View>
          <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.primary, top: -9 }}>
            {item.tripId}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            {/* <View> */}
              {/* {item.locations.map((location, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: index === 0 ? 9 : 20 }}>
                  <Image tintColor={index === 0 ? Colors.roundblue : Colors.locationround} source={IMAGES.round} style={{ height: 20, width: 20 }} />
                  <Text style={{ fontSize: 13, fontFamily: Medium, color: Colors.black, paddingLeft: 10 }}>
                    {location}
                  </Text>
                </View>
              ))} */}
            {/* </View> */}
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>Address</Text>
          <Text style={[styles.txt,{width:165}]}>{item.invoiceNo}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Trailer Open Photo</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Bill of Landing Photo</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Lumper Fee</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.proofOfDelivery} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Appointment Time</Text>
          <Text style={styles.txt}>{item.appointmentTime}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Check In Date & Time</Text>
          <Text style={styles.txt}>{item.checkinDate}</Text>
        </View>
        <View style={[styles.view,{borderBottomWidth:0}]}>
          <Text style={styles.txt1}>Check Out Date & Time</Text>
          <Text style={styles.txt}>{item.checkoutDate}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <View style={{marginTop:21,flexDirection:'row',marginHorizontal:24}}>
        <Image style={{height:24,width:24}} source={IMAGES.flag}/>
        <Text style={{fontFamily:Medium,fontSize:15,color:Colors.black,paddingLeft:15}}>Delivery-1</Text>
      </View>
      <FlatList data={deliveries} renderItem={renderDelivery} keyExtractor={item => item.id} />
    </SafeAreaView>
  );
}

export default Stop;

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
    paddingBottom: 10,
  },
  optionsContainer: {
    flexDirection: 'row',
    marginTop: 24,
    marginHorizontal: 24,
    justifyContent: 'space-between',
    width: '100%',
    height: 80,
  },
  option: {
    width: 100,
    height: 40,
    alignItems: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    paddingTop: 12
  },
  selectedOption: {
    backgroundColor: Colors.primary,
  },
  optionText: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Medium
  },
  selectedOptionText: {
    color: Colors.white,
  },
});
