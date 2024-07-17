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
    name: 'Eduardo Dutra',
    tripRate: '$1540.15',
    tripId: '#007237AERF',
    locations: [
      '8HF8+78C, Jyamrukkot 33200, Nepal',
      '8GFV+6C, Beni 33200, Nepal',
    ],
    invoiceNo: '-- --',
    invoiceSubmitted: 'No',
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    lumperFees: 'Approve',
    lumperFeesProof: IMAGES.eye,
    route: 'En Route'
  },
  {
    id: '2',
    name: 'Eduardo Dutra',
    tripRate: '$1540.15',
    tripId: '#007237AERF',
    locations: [
      '8HF8+78C, Jyamrukkot 33200, Nepal',
      '8GFV+6C, Beni 33200, Nepal',
    ],
    invoiceNo: '#0711-24',
    invoiceSubmitted: 'No',
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    lumperFees: 'Approve',
    lumperFeesProof: IMAGES.eye,
    route: 'En Route'
  }
];

const Delivery = ({ navigation }) => {
  const options = ['Booked', 'Ready', 'En Route', 'On Hold', 'Delivered', 'Invoiced', 'Paid', 'Cancelled'];
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState(new Date());

  const handleOption = (option) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter(item => item !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const formatDateToDDMMYYYY = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleConfirmDate = (selectedDate) => {
    const formattedDate = formatDateToDDMMYYYY(selectedDate);
    setDate(selectedDate);
    setDatePickerVisible(false);
    // setEventDate(formattedDate);
  };

  const renderDelivery = ({ item }) => (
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
      <View style={{ borderBottomWidth: 1, paddingHorizontal: 20, borderColor: Colors.border, paddingBottom: 10, backgroundColor: '#FAFBFE', paddingTop: 15 }}>
        <TouchableOpacity onPress={() => navigation.navigate('Order')}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}>
              {item.name}
            </Text>
            <View style={{ height: 34, width: 87, justifyContent: 'center', backgroundColor: item.route === 'En Route' ? '#FBF2E5' : '#E1EFE5', borderRadius: 5 }}>
              <Text style={{ fontSize: 15, fontFamily: SemiBold, color: item.route === 'En Route' ? '#FFA500' : '#008000', alignSelf: 'center' }}>
                {item.route}
              </Text>
            </View>
          </View>
          <Text style={{ fontSize: 15, fontFamily: Medium, color: Colors.primary, top: -9 }}>
            {item.tripId}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              {item.locations.map((location, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: index === 0 ? 9 : 20 }}>
                  <Image tintColor={index === 0 ? Colors.roundblue : Colors.locationround} source={IMAGES.round} style={{ height: 20, width: 20 }} />
                  <Text style={{ fontSize: 13, fontFamily: Medium, color: Colors.black, paddingLeft: 10 }}>
                    {location}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.view}>
          <Text style={styles.txt1}>Invoice No.</Text>
          <Text style={styles.txt}>{item.invoiceNo}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Invoice Submitted</Text>
          <Text style={[styles.txt, { color: item.invoiceSubmitted === 'Yes' ? Colors.green : Colors.red }]}>{item.invoiceSubmitted}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Tender Confirmation</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', left: 43 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.tenderConfirmation} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Proof of Delivery</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', left: 55 }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={item.proofOfDelivery} />
          </View>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
            <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={item.tenderDownload} />
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Lumper Fees</Text>
          <View style={{ backgroundColor: item.lumperFees === 'Approve' ? '#E5F4E5' : '#E8F6F7', padding: 8, borderRadius: 5 }}>
            <Text style={{ fontSize: 15, fontFamily: SemiBold, color: item.lumperFees === 'Approve' ? '#2AB300' : '#16A3AD' }}>
              {item.lumperFees}
            </Text>
          </View>
        </View>
        <View style={[styles.view, { borderBottomWidth: 0 }]}>
          <Text style={styles.txt1}>Lumper Fees Proof</Text>
          <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', left: 50 }}>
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
        title={"Deliveries"} 
        endimage={IMAGES.hdate} 
        plus={() => setDatePickerVisible(true)} 
      />
      <DatePicker
        modal
        open={isDatePickerVisible}
        date={date}
        mode="date"
        onConfirm={(selectedDate) => handleConfirmDate(selectedDate)}
        onCancel={() => setDatePickerVisible(false)}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                selectedOptions.includes(option) && styles.selectedOption
              ]}
              onPress={() => handleOption(option)}
            >
              <Text style={[
                styles.optionText,
                selectedOptions.includes(option) && styles.selectedOptionText
              ]}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <FlatList data={deliveries} renderItem={renderDelivery} keyExtractor={item => item.id} />
    </SafeAreaView>
  );
}

export default Delivery;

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
