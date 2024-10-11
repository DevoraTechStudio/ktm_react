// import React, { useState } from 'react';
// import { View, SafeAreaView, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';
// import Header from '../componets/header';
// import CustomButton from '../componets/button';
// import Input from '../componets/input';
// import { Colors } from '../constant/colors';
// import { IMAGES } from '../constant/images';
// import { launchImageLibrary } from 'react-native-image-picker';

// const Stop = ({ navigation }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     address: '',
//     contactName: '',
//     contactPhone: '',
//     contactEmail: '',
//     appointmentDate: '',
//     appointmentTime: '',
//     checkInDate: '',
//     checkInTime: '',
//     checkOutDate: '',
//     checkOutTime: '',
//     price: '',
//     notes: '',
//     selectedImage: null,
//     selectedImage2:null,
//   });

//   const handleChange = (name, value) => {
//     setFormData({ ...formData, [name]: value });
//   };

//   const openGallery = () => {
//     const options = {
//       title: 'Image Picker',
//       mediaType: 'photo',
//       quality: 0.5,
//     };

//     launchImageLibrary(options, (response) => {
//       if (!response.didCancel && response.assets) {
//         setFormData({ ...formData, selectedImage: response.assets[0].uri });
//       }
//     });
//   };
//   const openGallery2 = () => {
//     const options = {
//       title: 'Image Picker',
//       mediaType: 'photo',
//       quality: 0.5,
//     };

//     launchImageLibrary(options, (response) => {
//       if (!response.didCancel && response.assets) {
//         setFormData({ ...formData, selectedImage2: response.assets[0].uri });
//       }
//     });
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <Header back title={"Pick-Up-1"} />
//       <ScrollView contentContainerStyle={styles.scrollView}>
//         <View style={styles.formContainer}>
//           <Input
//             iconSource={IMAGES.person}
//             title={'Client Name'}
//             placeholder="Enter Name"
//             value={formData.name}
//             onChangeText={(text) => handleChange('name', text)}
//             validation={'*'}
//             marginHorizontal={24}
//           />
//           <Input
//             iconSource={IMAGES.location2}
//             title={'Delivery Address'}
//             placeholder="Enter Address"
//             value={formData.address}
//             onChangeText={(text) => handleChange('address', text)}
//             validation={'*'}
//             marginHorizontal={24}
//           />
//           <Input
//             iconSource={IMAGES.person}
//             title={'Contact Name(Optional)'}
//             placeholder="Enter Contact Name"
//             value={formData.contactName}
//             onChangeText={(text) => handleChange('contactName', text)}
//             // validation={'*'}
//             marginHorizontal={24}
//           />
//           <Input
//             iconSource={IMAGES.call2}
//             title={'Contact Phone(Optional)'}
//             placeholder="Enter Phone Number"
//             value={formData.contactPhone}
//             onChangeText={(text) => handleChange('contactPhone', text)}
//             // validation={'*'}
//             marginHorizontal={24}
//           />
//           <Input
//             iconSource={IMAGES.email}
//             title={'Contact Email(Optional)'}
//             placeholder="Enter Email"
//             value={formData.contactEmail}
//             onChangeText={(text) => handleChange('contactEmail', text)}
//             // validation={'*'}
//             marginHorizontal={24}
//           />
//           <View style={styles.dateTimeRow}>
//           <View style={styles.dateTimeRow}>
//   <Input
//     iconSource={IMAGES.date}
//     title={'Appointment Date'}
//     placeholder="DD/MM/YYYY"
//     value={formData.appointmentDate}
//     onChangeText={(text) => handleChange('appointmentDate', text)}
//     validation={'*'}
//     width={wp('40%')}
//     marginHorizontal={24} // Adjusted marginHorizontal
//   />
//   <Input
//     iconSource={IMAGES.time}
//     title={'Appointment Time'}
//     placeholder="Enter Time"
//     value={formData.appointmentTime}
//     onChangeText={(text) => handleChange('appointmentTime', text)}
//     validation={'*'}
//     width={wp('40%')}
//     marginHorizontal={5} // Adjusted marginHorizontal
//   />
// </View>

//           </View>
//           <View style={styles.dateTimeRow}>
//           <View style={styles.dateTimeRow}>
//             <Input
//               iconSource={IMAGES.date}
//               title={'Check In Date'}
//               placeholder="DD/MM/YYYY"
//               value={formData.checkInDate}
//               onChangeText={(text) => handleChange('checkInDate', text)}
//               validation={'*'}
//               width={wp('40%')}
//               marginHorizontal={24}
//             />
//             <Input
//               iconSource={IMAGES.time}
//               title={'Check In Time'}
//               placeholder="Enter Time"
//               value={formData.checkInTime}
//               onChangeText={(text) => handleChange('checkInTime', text)}
//               validation={'*'}
//               width={wp('40%')}
//               marginHorizontal={5}
//             />
//           </View>
//           </View>
//           <View style={styles.dateTimeRow}>
//           <View style={styles.dateTimeRow}>
//             <Input
//               iconSource={IMAGES.date}
//               title={'Check Out Date'}
//               placeholder="DD/MM/YYYY"
//               value={formData.checkOutDate}
//               onChangeText={(text) => handleChange('checkOutDate', text)}
//               validation={'*'}
//               width={wp('40%')}
//               marginHorizontal={24}
//             />
//             <Input
//               iconSource={IMAGES.time}
//               title={'Check Out Time'}
//               placeholder="Enter Time"
//               value={formData.checkOutTime}
//               onChangeText={(text) => handleChange('checkOutTime', text)}
//               validation={'*'}
//               width={wp('40%')}
//               marginHorizontal={5}
//             />
//           </View>
//           </View>
//           <View style={styles.priceImageRow}>
//             <Input
//             iconSource={IMAGES.dollar2}
//               width={wp('70%')}
//               value={formData.price}
//               onChangeText={(txt) => handleChange('price', txt)}
//               validation={'*'}
//               title={'Lumper Fee'}
//               placeholder="Enter Price"
//               marginHorizontal={24}
//             />
//             <TouchableOpacity onPress={openGallery}>
//               <Image source={formData.selectedImage ? { uri: formData.selectedImage } : IMAGES.image} style={styles.cameraImage} />
//             </TouchableOpacity>
//           </View>
//           <View style={styles.priceImageRow}>
//             <Input
//             iconSource={IMAGES.dollar2}
//               width={wp('70%')}
//               value={formData.price}
//               onChangeText={(txt) => handleChange('price', txt)}
//               validation={'*'}
//               title={'Upload Trailer Open Photo'}
//               placeholder="Description"
//               marginHorizontal={24}
//             />
//             <TouchableOpacity onPress={openGallery2}>
//               <Image source={formData.selectedImage2 ? { uri: formData.selectedImage2 } : IMAGES.image} style={styles.cameraImage} />
//             </TouchableOpacity>
//           </View>
//           <Input
//             title={'Notes'}
//             placeholder="Typing here..."
//             value={formData.notes}
//             onChangeText={(text) => handleChange('notes', text)}
//             validation={'*'}
//             marginHorizontal={24}
//           />
//           <CustomButton onPress={() => navigation.navigate("Expense")} title={'Submit'} marginHorizontal={24} />
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.white,
//   },
//   scrollView: {
//     flexGrow: 1,
//     alignItems: 'center',
//     paddingVertical: 20,
//   },
//   formContainer: {
//     paddingHorizontal: 0, // Adjusted padding to 0 for full screen marginHorizontal effect
//     width: wp('100%'),
//   },
//   dateTimeRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     // marginVertical: 10,
//     // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
//   },
//   priceImageRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     // marginVertical: 10,
//     // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
//   },
//   cameraImage: {
//     height: heightPercentageToDP(6),
//     width: heightPercentageToDP(6),
//     borderRadius: 7,
//     right:24,
//     top:5
//     // marginHorizontal:24
//   },
// });

// export default Stop;

import React from 'react';
import { Image, SafeAreaView, FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import { blue } from 'react-native-reanimated/lib/typescript/Colors';

// const deliveries = [
//   {
//     id: '1',
//     name: 'Alleny Lund',
//     tripId: '#007237AERF',
//     locations: [
//       '8HF8+78C, Jyamrukkot 33200, Nepal',

//     ],
//     customerName: 'Dollar Gill',
//     stopType: 'Pick Up',
//     appointmentDateTime: '12/11/2024 at 14:20',
//     stopDateTime: 'Stop Date & Time',
//     notes: 'Look... I feel like I m running out of ways to explain.',

//   },
// ];

const NextStop = ({ navigation, route }) => {
  const { data } = route.params;
  const item = data.stops[0];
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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header back title={"Pick-Up-1"} />
      {/* <FlatList
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={item => item.id}
      /> */}
      <View
        style={{
          marginHorizontal: 24,
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 7,
          paddingBottom: 15,
          marginTop: 30,
          overflow: 'hidden',
          // marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0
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
              {data?.clientname.clientname?data?.clientname.clientname:"--"}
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
              {/* {item.locations.map((location, index) => ( */}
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
              {/* {item.locations.map((location, index) => (
      <View key={index} style={{ flexDirection: 'row', alignItems: 'center', width: 237, marginTop: index === 0 ? 9 : 20 }}>
        <Image tintColor={index === 0 ? Colors.roundblue : Colors.locationgreen} source={IMAGES.round} style={{ height: 20, width: 20 }} />
      
        <Text
          style={{
            fontSize: 13,
            fontFamily: Medium,
            color: Colors.black,
            paddingLeft: 10,
            width:250
          }}
        >
          {location}
        </Text>
      </View>
    ))} */}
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
              {item.stopdatetime ? item.stopdatetime : '--'}
            </Text>

          </View>
          <View style={[styles.view, { borderBottomWidth: 0 }]}>
            <Text style={styles.txt1}>
              Notes
            </Text>
            <Text style={[styles.txt, { width: 130 }]}>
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

