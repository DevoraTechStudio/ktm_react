// import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import Header from '../componets/header'
// import Input from '../componets/input'
// import { launchImageLibrary } from 'react-native-image-picker'
// import { Colors } from '../constant/colors'
// import { IMAGES } from '../constant/images'
// import CustomButton from '../componets/button'
// import { RFValue } from 'react-native-responsive-fontsize'
// import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'

// const Proof = ({navigation}) => {
//     const [selectedImage, setSelectedImage] = useState(null);
//     const [plateNumber, setPlateNumber] = useState('');
//     const OpenGallery = () => {
//         const options = {
//             title: 'Image Picker',
//             mediaType: 'photo',
//             quality: 0.5,
//         };
//         launchImageLibrary(options, response => {
//             if (!response.didCancel && response.assets) {
//                 setSelectedImage(response.assets[0].uri);
//                 console.log('Response.assets', response.assets);
//             }
//         });
//     };
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//     <Header
//       back
//       title={"Proof Of Delivery"}
//     />
//         <View
//                     style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                         alignItems: 'center',
//                         // backgroundColor: 'red',
//                         marginRight: 24,marginTop:20
//                     }}>
//                     <Input

//                         width={widthPercentageToDP(70)}
//                         value={plateNumber}
//                         onChangeText={txt => {
//                             setPlateNumber(txt);// Clear error when typing
//                         }}
//                         validation={'*'}
//                         title={'Upload Trailer Open Photo'}
//                         placeholder="Description"
//                         // error={plateNumberError}
//                     />
//                     <TouchableOpacity onPress={OpenGallery} >
//                         <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{  height: heightPercentageToDP(6), width: heightPercentageToDP(6), top: 7, borderRadius: 7 }} />
//                     </TouchableOpacity>
//                 </View>
//                 <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
//             <CustomButton onPress={()=>navigation.navigate("Expense")}  title={'Next'} width={widthPercentageToDP('85')} />
//           </View>
//     </SafeAreaView>
//   )
// }

// export default Proof

// const styles = StyleSheet.create({})


import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native'
import React, { useState } from 'react'
import { launchImageLibrary } from 'react-native-image-picker'
import { RFValue } from 'react-native-responsive-fontsize'
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'
import DatePicker from 'react-native-date-picker'
import Header from '../componets/header'
import { Colors } from '../constant/colors'
import { IMAGES } from '../constant/images'
import Input from '../componets/input'
import CustomButton from '../componets/button'

const Proof = ({ navigation }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [billOfLading, setBillOfLading] = useState(null);
    const [plateNumber, setPlateNumber] = useState('');
    const [lumperFee, setLumperFee] = useState('');
    const [checkInDate, setCheckInDate] = useState(new Date());
    const [checkOutDate, setCheckOutDate] = useState(new Date());
    const [showCheckInPicker, setShowCheckInPicker] = useState(false);
    const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

    const OpenGallery = (setImage) => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
            includeBase64: true,
        };
        launchImageLibrary(options, response => {
            if (!response.didCancel && response.assets) {
                setImage(response.assets[0].uri);
                console.log('Response.assets', response.assets);
            }
        });
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={"Proof Of Delivery"} />
            <View style={{ flex: 1,  paddingTop: 20 }}>
                <View style={styles.row}>
                    <Input
                        width={widthPercentageToDP(70)}
                        value={plateNumber}
                        onChangeText={txt => setPlateNumber(txt)}
                        validation={'*'}
                        title={'Upload Trailer Open Photo'}
                        placeholder="Description"
                        error={'hygyhghgh'}
                    />
                    <TouchableOpacity onPress={() => OpenGallery(setSelectedImage)}>
                        <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={styles.image} />
                    </TouchableOpacity>
                </View>
                <View style={styles.row}>
                    <Input
                        width={widthPercentageToDP(70)}
                        value={billOfLading}
                        onChangeText={txt => setBillOfLading(txt)}
                        validation={'*'}
                        title={'Bill of Lading or Photo Upload'}
                        placeholder="Description"
                    />
                    <TouchableOpacity onPress={() => OpenGallery(setBillOfLading)}>
                        <Image source={billOfLading ? { uri: billOfLading } : IMAGES.camera1} style={styles.image} />
                    </TouchableOpacity>
                </View>
                <Input
                    width={widthPercentageToDP(100)}
                    value={lumperFee}
                    onChangeText={txt => setLumperFee(txt)}
                    validation={'*'}
                    title={'Lumper Fee'}
                    placeholder="Enter Lumper Fee"
                    keyboardType="numeric"
                />
                <View style={styles.dateRow}>
                    <Text style={styles.dateText}>Check In Date*</Text>
                    <TouchableOpacity onPress={() => setShowCheckInPicker(true)}>
                        <Text>{checkInDate.toDateString()}</Text>
                    </TouchableOpacity>
                    <DatePicker
                        modal
                        open={showCheckInPicker}
                        date={checkInDate}
                        onConfirm={(date) => {
                            setShowCheckInPicker(false);
                            setCheckInDate(date);
                        }}
                        onCancel={() => {
                            setShowCheckInPicker(false);
                        }}
                    />
                </View>
                <View style={styles.dateRow}>
                    <Text style={styles.dateText}>Check Out Date*</Text>
                    <TouchableOpacity onPress={() => setShowCheckOutPicker(true)}>
                        <Text>{checkOutDate.toDateString()}</Text>
                    </TouchableOpacity>
                    <DatePicker
                        modal
                        open={showCheckOutPicker}
                        date={checkOutDate}
                        onConfirm={(date) => {
                            setShowCheckOutPicker(false);
                            setCheckOutDate(date);
                        }}
                        onCancel={() => {
                            setShowCheckOutPicker(false);
                        }}
                    />
                </View>
                <View style={styles.bottomButton}>
                    <CustomButton onPress={() => navigation.navigate("Expense")} title={'Submit'} width={widthPercentageToDP('85')} />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default Proof

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        // justifyContent: 'space-between',
        alignItems: 'center',
        // marginBottom: 20,
    },
    image: {
        height: heightPercentageToDP(6),
        width: heightPercentageToDP(6),
        borderRadius: 7,
    },
    dateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    dateText: {
        fontSize: RFValue(14),
    },
    bottomButton: {
        position: 'absolute',
        bottom: RFValue(40),
        alignSelf: 'center',
    }
});
