import React, { useState } from 'react';
import { View, SafeAreaView, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Header from '../componets/header';
import CustomButton from '../componets/button';
import Input from '../componets/input';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { launchImageLibrary } from 'react-native-image-picker';

const ProofDelivery = ({ navigation }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
        appointmentDate: '',
        appointmentTime: '',
        checkInDate: '',
        checkInTime: '',
        checkOutDate: '',
        checkOutTime: '',
        price: '',
        notes: '',
        selectedImage: null,
        selectedImage2: null,
        selectedImage3: null,

    });

    const handleChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const openGallery = () => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };

        launchImageLibrary(options, (response) => {
            if (!response.didCancel && response.assets) {
                setFormData({ ...formData, selectedImage: response.assets[0].uri });
            }
        });
    };
    const openGallery2 = () => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };

        launchImageLibrary(options, (response) => {
            if (!response.didCancel && response.assets) {
                setFormData({ ...formData, selectedImage2: response.assets[0].uri });
            }
        });
    };
    const openGallery3 = () => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };

        launchImageLibrary(options, (response) => {
            if (!response.didCancel && response.assets) {
                setFormData({ ...formData, selectedImage3: response.assets[0].uri });
            }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header back title={"Proof Of Delivery (Point 1)"} />
            <ScrollView contentContainerStyle={styles.scrollView}>
                <View style={styles.formContainer}>
               
                    <Input
                        // iconSource={IMAGES.location2}
                        title={'Delivery Address'}
                        placeholder="Enter Delivery Address"
                        value={formData.address}
                        onChangeText={(text) => handleChange('address', text)}
                        validation={'*'}
                        marginHorizontal={24}
                    />
                  
                    <View style={styles.priceImageRow}>
                        <Input
                            // iconSource={IMAGES.dollar2}
                            width={wp('70%')}
                            value={formData.price}
                            onChangeText={(txt) => handleChange('price', txt)}
                            validation={'*'}
                            title={'Upload Trailer Open Photo'}
                            placeholder="Description"
                            marginHorizontal={24}
                        />
                        <TouchableOpacity onPress={openGallery}>
                            <Image source={formData.selectedImage ? { uri: formData.selectedImage } : IMAGES.image} style={styles.cameraImage} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.priceImageRow}>
                        <Input
                            // iconSource={IMAGES.dollar2}
                            width={wp('70%')}
                            value={formData.price}
                            onChangeText={(txt) => handleChange('price', txt)}
                            validation={'*'}
                            title={'Bill of Lading or Photo Upload'}
                            placeholder="Description"
                            marginHorizontal={24}
                        />
                        <TouchableOpacity onPress={openGallery2}>
                            <Image source={formData.selectedImage2 ? { uri: formData.selectedImage2 } : IMAGES.image} style={styles.cameraImage} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.priceImageRow}>
                        <Input
                            iconSource={IMAGES.person}
                            width={wp('70%')}
                            value={formData.price}
                            onChangeText={(txt) => handleChange('price', txt)}
                            validation={'*'}
                            title={'Lumper Fee'}
                            placeholder="Enter Lumper Fee"
                            marginHorizontal={24}
                        />
                        <TouchableOpacity onPress={openGallery3}>
                            <Image source={formData.selectedImage3 ? { uri: formData.selectedImage3 } : IMAGES.image} style={styles.cameraImage} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.dateTimeRow}>
                        <View style={styles.dateTimeRow}>
                            <Input
                                iconSource={IMAGES.date}
                                title={'Appointment Date'}
                                placeholder="DD/MM/YYYY"
                                value={formData.appointmentDate}
                                onChangeText={(text) => handleChange('appointmentDate', text)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24} // Adjusted marginHorizontal
                            />
                            <Input
                                iconSource={IMAGES.time}
                                title={'Appointment Time'}
                                placeholder="Enter Time"
                                value={formData.appointmentTime}
                                onChangeText={(text) => handleChange('appointmentTime', text)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={5} // Adjusted marginHorizontal
                            />
                        </View>

                    </View>
                    <View style={styles.dateTimeRow}>
                        <View style={styles.dateTimeRow}>
                            <Input
                                iconSource={IMAGES.date}
                                title={'Check In Date'}
                                placeholder="DD/MM/YYYY"
                                value={formData.checkInDate}
                                onChangeText={(text) => handleChange('checkInDate', text)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24}
                            />
                            <Input
                                iconSource={IMAGES.time}
                                title={'Check In Time'}
                                placeholder="Enter Time"
                                value={formData.checkInTime}
                                onChangeText={(text) => handleChange('checkInTime', text)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={5}
                            />
                        </View>
                    </View>
                    <View style={{marginTop:30}}>
                    <CustomButton onPress={() => navigation.navigate("Expense")} title={'Submit'} marginHorizontal={24} />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    scrollView: {
        flexGrow: 1,
        alignItems: 'center',
        paddingVertical: 20,
    },
    formContainer: {
        paddingHorizontal: 0, // Adjusted padding to 0 for full screen marginHorizontal effect
        width: wp('100%'),
    },
    dateTimeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // marginVertical: 10,
        // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
    },
    priceImageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // marginVertical: 10,
        // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
    },
    cameraImage: {
        height: heightPercentageToDP(6),
        width: heightPercentageToDP(6),
        borderRadius: 7,
        right: 24,
        top: 5
        // marginHorizontal:24
    },
});

export default ProofDelivery;

