
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { useNavigation } from '@react-navigation/native';
import Input from '../componets/input';
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';


const LeaveForm = () => {
    const navigation = useNavigation();
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [isStartDatePickerVisible, setStartDatePickerVisible] = useState(false);
    const [isEndDatePickerVisible, setEndDatePickerVisible] = useState(false);
    const [reason, setReason] = useState('');

    const handleConfirmStartDate = (date) => {
        setStartDate(date);
        setStartDatePickerVisible(false);
    };

    const handleConfirmEndDate = (date) => {
        setEndDate(date);
        setEndDatePickerVisible(false);
    };

    const handleSubmit = () => {
        // Add your form submission logic here
        navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title="Leave Form" />
            <View style={styles.container}>
                <View style={styles.dateTimeRow}>
                    <View style={styles.dateTimeRow}>
                        <TouchableOpacity onPress={() => setStartDatePickerVisible(true)}>
                            <Input
                                iconSource={IMAGES.date}
                                onPress={() => setStartDatePickerVisible(true)}
                                title={'Start Date'}
                                placeholder="DD/MM/YYYY"
                                value={startDate.toLocaleDateString()}
                                editable={false}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24} // Adjusted marginHorizontal
                            />
                        </TouchableOpacity>
                        <Input
                            iconSource={IMAGES.time}
                            title={'Start Time'}
                            placeholder="Enter Time"
                            validation={'*'}
                            width={wp('40%')}
                            marginHorizontal={5} 
                        />
                    </View>

                </View>
                <View style={styles.dateTimeRow}>
                    <View style={styles.dateTimeRow}>
                        <TouchableOpacity onPress={() => setEndDatePickerVisible(true)}>
                            <Input
                                iconSource={IMAGES.date}
                                title={'End Date'}
                                placeholder="DD/MM/YYYY"
                                value={endDate.toLocaleDateString()}
                                editable={false}
                                onPress={() => setEndDatePickerVisible(true)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24}
                            />
                        </TouchableOpacity>
                        <Input
                            iconSource={IMAGES.time}
                            title={'End Time'}
                            placeholder="Enter Time"
                            // value={formData.checkInTime}
                            // onChangeText={(text) => handleChange('checkInTime', text)}
                            validation={'*'}
                            width={wp('40%')}
                            marginHorizontal={5}
                        />
                    </View>
                </View>
                {/* <TouchableOpacity  onPress={() => setStartDatePickerVisible(true)}>
                    <Input
                    rightIcon={IMAGES.calender1}
                    onPress={() => setStartDatePickerVisible(true)}
                        validation="*"
                        title="Start Date*"
                        placeholder="Select Date"
                        value={startDate.toLocaleDateString()}
                        editable={false}
                        tintColor={Colors.primary}
                    />
                </TouchableOpacity> */}
                <DatePicker
                    modal
                    mode="date"
                    open={isStartDatePickerVisible}
                    date={startDate}
                    onConfirm={handleConfirmStartDate}
                    onCancel={() => setStartDatePickerVisible(false)}
                />
                {/* <TouchableOpacity onPress={() => setEndDatePickerVisible(true)}>
                    <Input
                     rightIcon={IMAGES.calender1}
                    onPress={() => setEndDatePickerVisible(true)}
                        validation="*"
                        title="End Date*"
                        placeholder="Select Date"
                        value={endDate.toLocaleDateString()}
                        editable={false}
                        tintColor={Colors.primary}
                    />
                </TouchableOpacity> */}
                <DatePicker
                    modal
                    mode="date"
                    open={isEndDatePickerVisible}
                    date={endDate}
                    onConfirm={handleConfirmEndDate}
                    onCancel={() => setEndDatePickerVisible(false)}
                />
                <Input
                    validation="*"
                    title="Leave Reason"
                    placeholder="Type here...."
                    value={reason}
                    onChangeText={setReason}
                />
            </View>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        // padding: 20,
        marginTop: 20
    },
    submitButton: {
        marginTop: 20,
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center', position: 'absolute', bottom: 20, width: '90%', alignSelf: 'center'
    },
    submitButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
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
});

export default LeaveForm;
