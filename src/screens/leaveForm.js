
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { useNavigation } from '@react-navigation/native';
import Input from '../componets/input';
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import DateInput from '../componets/dateinput';


const LeaveForm = () => {
    const navigation = useNavigation();
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [isStartDatePickerVisible, setStartDatePickerVisible] = useState(false);
    const [isEndDatePickerVisible, setEndDatePickerVisible] = useState(false);
    const [reason, setReason] = useState('');
    const [errors, setErrors] = useState({});
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    const handleConfirmStartDate = (date) => {
        setStartDate(date);
        setStartDatePickerVisible(false);
    };

    const handleConfirmEndDate = (date) => {
        setEndDate(date);
        setEndDatePickerVisible(false);
    };

    // const handleSubmit = () => {
    //     // Add your form submission logic here
    //     navigation.navigate('Home');
    // };

    const validate = () => {
        const newErrors = {};
        if (!reason) {
            newErrors.reason = 'Leave Reason is required';
        } else if (!startDate) {
            newErrors.startDate = 'Start Date is required';
        } else if (!startTime) {
            newErrors.startTime = 'Start Time is required';
        } else if (!endDate) {
            newErrors.endDate = 'End Date is required';
        } else if (!endTime) {
            newErrors.endTime = 'End Time is required';
        }
        return newErrors;
    };
    

    const handleSubmit = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        // Add your form submission logic here
        navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title="Leave Form" />
            <View style={styles.container}>
                <View style={styles.dateTimeRow}>
                    {/* <View style={styles.dateTimeRow}> */}
                        {/* <TouchableOpacity onPress={() => setStartDatePickerVisible(true)}> */}
                            {/* <Input
                                iconSource={IMAGES.date}
                                onPress={() => setStartDatePickerVisible(true)}
                                title={'Start Date'}
                                placeholder="DD/MM/YYYY"
                                value={startDate.toLocaleDateString()}
                                editable={false}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24} // Adjusted marginHorizontal
                                error={errors.startDate}
                            /> */}
                              <DateInput 
                               style={{ borderColor: errors.startDate ? Colors.red : Colors.gray1 }}
                            title="Start Date" 
                            iconSource={IMAGES.date}
                            value={startDate.toLocaleDateString()}
                            // onChange={(date) => handleChange('startDate', date)}
                            width={149}
                            validation={'*'}
                            error={errors.startDate}
                        />
                        {/* </TouchableOpacity> */}
                        <Input
                        style={{ borderColor: errors.startTime ? Colors.red : Colors.gray1 }}
                            iconSource={IMAGES.time}
                            title={'Start Time'}
                            placeholder="Enter Time"
                            validation={'*'}
                            width={wp('40%')}
                            // marginHorizontal={5} 
                            value={startTime}
                            onChangeText={(text) => {
                                setStartTime(text);
                                setErrors((prevErrors) => ({ ...prevErrors, startTime: null }));
                            }}
                            // onChangeText={setStartTime}
                            // error={errors.startTime}
                        />
                    {/* </View> */}
                </View>
                <View style={styles.dateTimeRow}>
                    {/* <View style={styles.dateTimeRow}> */}
                        {/* <TouchableOpacity onPress={() => setEndDatePickerVisible(true)}> */}
                            {/* <Input
                                iconSource={IMAGES.date}
                                title={'End Date'}
                                placeholder="DD/MM/YYYY"
                                value={endDate.toLocaleDateString()}
                                editable={false}
                                onPress={() => setEndDatePickerVisible(true)}
                                validation={'*'}
                                width={wp('40%')}
                                marginHorizontal={24}
                            /> */}
                             <DateInput 
                            title="End Date" 
                            iconSource={IMAGES.date}
                            value={endDate.toLocaleDateString()}
                            // onChange={(date) => handleChange('endDate', date)}
                            width={149}
                            validation={'*'}
                            error={errors.endDate}
                        />
                        {/* </TouchableOpacity> */}
                        <Input
                         style={{ borderColor: errors.endTime ? Colors.red : Colors.gray1 }}
                            iconSource={IMAGES.time}
                            title={'End Time'}
                            placeholder="Enter Time"
                            value={endTime}
                            onChangeText={(text) => {
                                setEndTime(text);
                                setErrors((prevErrors) => ({ ...prevErrors, endTime: null }));
                            }}
                        // onChangeText={setEndTime}
                            // value={formData.checkInTime}
                            // onChangeText={(text) => handleChange('checkInTime', text)}
                            validation={'*'}
                            width={wp('40%')}
                            // marginHorizontal={5}
                            // error={errors.endTime}
                        />
                    {/* </View> */}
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
                {/* <DatePicker
                    modal
                    mode="date"
                    open={isStartDatePickerVisible}
                    date={startDate}
                    onConfirm={handleConfirmStartDate}
                    onCancel={() => setStartDatePickerVisible(false)}
                /> */}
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
                {/* <DatePicker
                    modal
                    mode="date"
                    open={isEndDatePickerVisible}
                    date={endDate}
                    onConfirm={handleConfirmEndDate}
                    onCancel={() => setEndDatePickerVisible(false)}
                /> */}
                <Input
                    validation="*"
                    title="Leave Reason"
                    placeholder="Type here...."
                    value={reason}
                    // onChangeText={setReason}
                    error={errors.reason}
                    onChangeText={(text) => {
                        setReason(text);
                        setErrors((prevErrors) => ({ ...prevErrors, reason: null }));
                    }}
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
