import React, { useEffect, useState } from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import DatePicker from 'react-native-date-picker';
import { getData } from '../utils/storeData';

const deliveries = [
  {
    id: '1',
    name: 'Joshcarle',
    tripmail: 'joshcarle@gmail.com',
    // locations: [
    //   '8HF8+78C, Jyamrukkot 33200, Nepal',
    //   '8GFV+6C, Beni 33200, Nepal',
    // ],
    invoiceNo: '+977 1234567895',
    address:'Master Marg 14, Kathmandu 44600, Nepal',
    bdate:'15/12/1990',
    hiredate:'12/02/2023',
    // invoiceSubmitted: 'No',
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

const Drivers = ({ navigation }) => {

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const [data, setData] = useState('');
  const DriverData = async () => {
    const DriverData = await getData("DriverData");
    setData(DriverData);
    console.log("dataaaadataaaadataaaadataaaa", dataaaa);
  };
  // const { navigation } = props;
  useEffect(() => {
    DriverData();
  }, []);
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
       
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.primary}}>
            {item.tripmail}
          </Text>
          </View>
         
          <View style={{ flexDirection: 'row' }}>
        
          </View>
      
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>Phone Number</Text>
          <Text style={styles.txt}>{item.invoiceNo}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Driver Address</Text>
          <Text style={[styles.txt,{width:180}]}>{item.address}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Birth Date</Text>
          <Text style={styles.txt}>{item.bdate}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Hire Date</Text>
          <Text style={styles.txt}>{item.hiredate}</Text>
        </View>
        <View style={styles.view}>
          <View>
          <Text style={styles.txt2}>Lease Agreement</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={styles.view}>
          <View>
          <Text style={styles.txt2}>Rules and Regulation</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={styles.view}>
          <View>
          <Text style={styles.txt2}>Insurance</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={styles.view}>
          <View>
          <Text style={styles.txt2}>Drug Test</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={styles.view}>
          <View>
          <Text style={styles.txt2}>Driver’s License Front& Back</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={[styles.view,]}>
          <View>
          <Text style={styles.txt2}>DOT Medical Card</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
        <View style={[styles.view,{borderBottomWidth:0}]}>
          <View>
          <Text style={styles.txt2}>Substance Participation</Text>
          <Text style={styles.txt1}>Expiration Date: 30/12/2025</Text>
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center',position:'absolute',right:35 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
          
        </View>
       
      
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
       <Header
        back
        title={"Driver"}
      />
    
      <FlatList data={deliveries} renderItem={renderDelivery} keyExtractor={item => item.id} />
    </SafeAreaView>
  );
}

export default Drivers;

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
  txt2: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.primary,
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
