import React, { useState } from 'react';
import { View, SafeAreaView, ScrollView, StyleSheet, Image, TouchableOpacity, Text } from 'react-native';
import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Header from '../componets/header';
import CustomButton from '../componets/button';
import Input from '../componets/input';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { launchImageLibrary } from 'react-native-image-picker';
import DatePicker from "react-native-date-picker";
import DateInput from '../componets/dateinput';

const ProofDelivery = ({ navigation }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
        appointmentTime: '',
        checkInDate: '',
        checkInTime: '',
        checkOutDate: '',
        checkOutTime: '',
        price: '',
        price1: '',
        price2: '',
        notes: '',
        selectedImage: null,
        selectedImage2: null,
        selectedImage3: null,
    });
    const [errors, setErrors] = useState({});

    const handleChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' }); // Clear error if value changes
        }
    };

    const openGallery = (imageKey) => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };

        launchImageLibrary(options, (response) => {
            if (!response.didCancel && response.assets) {
                setFormData({ ...formData, [imageKey]: response.assets[0].uri });
                setErrors({ ...errors, [imageKey]: '' }); // Clear error if image is selected
            }
        });
    };

    const validate = () => {
        const newErrors = {};
    
        if (!formData.address) {
            newErrors.address = 'Delivery Address is required';
        }
        else if (!formData.price) {
            newErrors.price = 'Description is required';
        }
        else if (!formData.price1) {
            newErrors.price1 = 'Description is required';
        }
        else if (!formData.price2) {
            newErrors.price2 = 'Description is required';
        }
        else if (!formData.selectedImage) {
            newErrors.selectedImage = 'Trailer Open Photo is required';
        }
        else if (!formData.selectedImage2) {
            newErrors.selectedImage2 = 'Bill of Lading or Photo is required';
        }
        else if (!formData.selectedImage3) {
            newErrors.selectedImage3 = 'Lumper Fee Photo is required';
        }
        else if (!formData.appointmentTime) {
            newErrors.appointmentTime = 'Appointment Time is required';
        }
        else if (!formData.checkInDate) {
            newErrors.checkInDate = 'Check In Date is required';
        }
        else if (!formData.checkInTime) {
            newErrors.checkInTime = 'Check In Time is required';
        }
        else if (!formData.checkOutDate) {
            newErrors.checkOutDate = 'Check Out Date is required';
        }
        else if (!formData.checkOutTime) {
            newErrors.checkOutTime = 'Check Out Time is required';
        }
    
        return newErrors;
    };
    

    const handleSubmit = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        navigation.navigate("Expense");
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header back title={"Proof Of Delivery (Point 1)"} />
            <ScrollView contentContainerStyle={styles.scrollView}>
                <View style={styles.formContainer}>
                    <Input
                        title={'Delivery Address'}
                        placeholder="Enter Delivery Address"
                        value={formData.address}
                        onChangeText={(text) => handleChange('address', text)}
                        validation={'*'}
                        marginHorizontal={24}
                        error={errors.address}
                        iconSource={IMAGES.location2}
                    />
                    <View style={styles.priceImageRow}>
                        <Input
                            width={wp('70%')}
                            value={formData.price}
                            onChangeText={(txt) => handleChange('price', txt)}
                            validation={'*'}
                            title={'Upload Trailer Open Photo'}
                            placeholder="Description"
                            marginHorizontal={24}
                            error={errors.price}
                        />
                        <TouchableOpacity onPress={() => openGallery('selectedImage')}>
                            <Image source={formData.selectedImage ? { uri: formData.selectedImage } : IMAGES.image} style={[styles.cameraImage, { borderColor: errors.selectedImage ? Colors.red : Colors.gray1, borderWidth: 1 }]} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.priceImageRow}>
                        <Input
                            width={wp('70%')}
                            value={formData.price1}
                            onChangeText={(txt) => handleChange('price1', txt)}
                            validation={'*'}
                            title={'Bill of Lading or Photo Upload'}
                            placeholder="Description"
                            marginHorizontal={24}
                            error={errors.price1}
                        />
                        <TouchableOpacity onPress={() => openGallery('selectedImage2')}>
                            <Image source={formData.selectedImage2 ? { uri: formData.selectedImage2 } : IMAGES.image} style={[styles.cameraImage, { borderColor: errors.selectedImage2 ? Colors.red : Colors.gray1, borderWidth: 1 }]} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.priceImageRow}>
                        <Input
                            width={wp('70%')}
                            value={formData.price2}
                            onChangeText={(txt) => handleChange('price2', txt)}
                            validation={'*'}
                            title={'Lumper Fee'}
                            placeholder="Enter Lumper Fee"
                            marginHorizontal={24}
                            error={errors.price2}
                            iconSource={IMAGES.person}
                        />
                        <TouchableOpacity onPress={() => openGallery('selectedImage3')}>
                            <Image source={formData.selectedImage3 ? { uri: formData.selectedImage3 } : IMAGES.image} style={[styles.cameraImage, { borderColor: errors.selectedImage3 ? Colors.red : Colors.gray1, borderWidth: 1 }]} />
                        </TouchableOpacity>
                    </View>
                    <Input
                        title={'Appointment Time'}
                        placeholder="Enter Appointment Time"
                        value={formData.appointmentTime}
                        onChangeText={(text) => handleChange('appointmentTime', text)}
                        validation={'*'}
                        marginHorizontal={24}
                        error={errors.appointmentTime}
                        iconSource={IMAGES.time}
                    />
                    <View style={styles.dateTimeRow}>
                    <DateInput 
                            title="Check In Date" 
                            validation={'*'} 
                            iconSource={IMAGES.date}
                            value={formData.checkInDate}
                            onChange={(date) => handleChange('checkInDate', date)}
                            error={errors.checkInDate}
                        />
                        <Input
                            style={{ borderColor: errors.checkInTime ? Colors.red : Colors.gray1 }}
                            iconSource={IMAGES.time}
                            title={'Check In Time'}
                            placeholder="Enter Time"
                            value={formData.checkInTime}
                            onChangeText={(text) => handleChange('checkInTime', text)}
                            validation={'*'}
                            width={wp('40%')}
                            error={errors.checkInTime}
                        />
                    </View>
                    <View style={styles.dateTimeRow}>
                        <DateInput 
                            title="Check Out Date" 
                            validation={'*'}
                            iconSource={IMAGES.date}
                            onChangeText={(date) => handleChange('checkOutDate', date)}
                            value={formData.checkOutDate}
                            error={errors.checkOutDate}
                           borderColor={ Colors.red }
                                
                           
                        />
                        <Input
                            style={{ borderColor: errors.checkOutTime ? Colors.red : Colors.gray1 }}
                            iconSource={IMAGES.time}
                            title={'Check Out Time'}
                            placeholder="Enter Time"
                            value={formData.checkOutTime}
                            onChangeText={(text) => handleChange('checkOutTime', text)}
                            validation={'*'}
                            width={wp('40%')}
                            error={errors.checkOutTime}
                        />
                    </View>
                    <View style={{ marginTop: 30 }}>
                        <CustomButton onPress={handleSubmit} title={'Submit'} marginHorizontal={24} />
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
    },
    priceImageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cameraImage: {
        height: heightPercentageToDP(6),
        width: heightPercentageToDP(6),
        borderRadius: 7,
        right: 24,
        top: 5,
    },
});

export default ProofDelivery;
