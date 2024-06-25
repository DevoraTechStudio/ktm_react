import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useState } from 'react';
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import { Medium, Regular, dis, title } from '../constant/styles';
import Input from '../componets/input';
import CustomButton from '../componets/button';
import SelectDropdown from 'react-native-select-dropdown';
import { RFValue } from 'react-native-responsive-fontsize';
import { IMAGES } from '../constant/images';
import DatePicker from 'react-native-date-picker';
import {
    heightPercentageToDP,
    widthPercentageToDP,
} from 'react-native-responsive-screen';
import { launchImageLibrary } from 'react-native-image-picker';

const TruckInfo = ({ navigation }) => {
    const [date, setDate] = useState('');
    const [typeselectedItem, settypeSelectedItem] = useState({});
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const OpenGallery = () => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };
        launchImageLibrary(options, response => {
            if (!response.didCancel && response.assets) {
                setSelectedImage(response.assets[0].uri);
                console.log('Response.assets', response.assets);
            }
        });
    };
    // Add state variables for form fields
    const [companyName, setCompanyName] = useState('');
    const [model, setModel] = useState('');
    const [year, setYear] = useState('');
    const [plateNumber, setPlateNumber] = useState('');
    const [vinNumber, setVinNumber] = useState('');
    const [odometerMiles, setOdometerMiles] = useState('');
    const [inspectionDate, setInspectionDate] = useState('');

    // Add state variables for error messages
    const [companyNameError, setCompanyNameError] = useState('');
    const [modelError, setModelError] = useState('');
    const [yearError, setYearError] = useState('');
    const [plateNumberError, setPlateNumberError] = useState('');
    const [vinNumberError, setVinNumberError] = useState('');
    const [odometerMilesError, setOdometerMilesError] = useState('');
    const [inspectionDateError, setInspectionDateError] = useState('');

    const handleSelectItem = (selectedItem, index) => {
        settypeSelectedItem(selectedItem);
    };

    // Validation function
    const validateForm = () => {
        if (!companyName) {
            console.log('efg');
            setCompanyNameError('Company name is required');
        } else if (!model) {
            console.log('th');
            setModelError('Model is required');
        } else if (!year) {
            console.log('uk');
            setYearError('Year is required');
        } else if (!plateNumber) {
            console.log('iop');
            setPlateNumberError('Plate number is required');
        } else if (!vinNumber) {
            console.log('rty');
            setVinNumberError('VIN number is required');
        } else if (!odometerMiles) {
            console.log('qwe');
            setOdometerMilesError('Odometer miles are required');
        } else if (!inspectionDate) {
            console.log('7i');
            setInspectionDateError('Last inspection date is required');
        } else if (!typeselectedItem.title) {
            console.log('cvb');
            setTypeselectedItemError('Trailer type is required');
        } else {
            console.log('pppp');
            saveData();
        }
    };

    const saveData = () => {
        // Your save data logic here
        console.log('Data saved successfully!');
    };

    const handleSubmit = () => {
        validateForm();
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={'Trucks and Trailer Info'} />
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
                    <Text style={styles.title}>Truck Information</Text>
                    <Text style={styles.dis}>
                        Please Upload your Truck and Trailer information
                    </Text>
                </View>
                <Input
                    value={companyName}
                    onChangeText={txt => {
                        setCompanyName(txt);
                        setCompanyNameError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'Company name'}
                    placeholder="Mahindra"
                    error={companyNameError}
                />
                <Input
                    value={model}
                    onChangeText={txt => {
                        setModel(txt);
                        setModelError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'Model'}
                    placeholder="Mahindra"
                    error={modelError}
                />
                <Input
                    value={year}
                    onChangeText={txt => {
                        setYear(txt);
                        setYearError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'Year'}
                    placeholder="2002"
                    error={yearError}
                />
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        // backgroundColor: 'red',
                        marginRight: 24
                    }}>
                    <Input

                        width={'240%'}
                        value={plateNumber}
                        onChangeText={txt => {
                            setPlateNumber(txt);
                            setPlateNumberError(''); // Clear error when typing
                        }}
                        validation={'*'}
                        title={'Plate number'}
                        placeholder="2001"
                        error={plateNumberError}
                    />
                    <TouchableOpacity onPress={OpenGallery} >
                        <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{ height: 50, width: 50, top: 7, borderRadius: 7 }} />
                    </TouchableOpacity>
                </View>
                <Input
                    value={vinNumber}
                    onChangeText={txt => {
                        setVinNumber(txt);
                        setVinNumberError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'VIN number'}
                    placeholder="123456"
                    error={vinNumberError}
                />
                <Input
                    value={odometerMiles}
                    onChangeText={txt => {
                        setOdometerMiles(txt);
                        setOdometerMilesError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'Odometer miles'}
                    placeholder="123456"
                    error={odometerMilesError}
                />
                <Input
                    value={inspectionDate}
                    onChangeText={txt => {
                        setInspectionDate(txt);
                        setInspectionDateError(''); // Clear error when typing
                    }}
                    validation={'*'}
                    title={'Last Inspection date'}
                    placeholder="22/02/2023"
                    error={inspectionDateError}
                />
                <Text style={styles.title1}>
                    Trailer Type<Text style={{ color: Colors.red }}>*</Text>
                </Text>
                <SelectDropdown
                    data={[{ title: 'refrigerated' }, { title: 'non refrigerated' }]}
                    onSelect={handleSelectItem}
                    renderButton={(item, isOpened) => (
                        <View style={styles.dropdownButtonStyle}>
                            <Text style={styles.dropdownButtonTxtStyle}>
                                {typeselectedItem.title
                                    ? typeselectedItem.title
                                    : 'refrigerated'}
                            </Text>
                            <Image
                                source={IMAGES.down}
                                style={{
                                    height: 20,
                                    width: 20,
                                    tintColor: Colors.black,
                                }}
                            />
                        </View>
                    )}
                    renderItem={(item, index, isSelected) => (
                        <View
                            style={[
                                styles.dropdownItemStyle,
                                isSelected && { backgroundColor: Colors.white },
                            ]}>
                            <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
                        </View>
                    )}
                    showsVerticalScrollIndicator={false}
                    dropdownStyle={styles.dropdownMenuStyle}
                />
                <CustomButton title={'Submit'} marginTop={30} onPress={handleSubmit} />
                <View style={{ paddingBottom: 30 }}></View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default TruckInfo;

const styles = StyleSheet.create({
    title: {
        ...title,
    },
    dis: {
        ...dis,
    },
    dropdownButtonStyle: {
        height: RFValue(45),
        borderWidth: 1,
        borderColor: Colors.gray1,
        borderRadius: 7,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
        marginTop: RFValue(5),
        marginHorizontal: 24,
    },
    dropdownButtonTxtStyle: {
        flex: 1,
        fontSize: 14,
        fontFamily: Medium,
        color: Colors.black,
    },
    dropdownMenuStyle: {
        backgroundColor: Colors.white,
        borderRadius: 8,
        fontFamily: Medium,
        color: Colors.black,
    },
    dropdownItemStyle: {
        width: '100%',
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
    },
    dropdownItemTxtStyle: {
        flex: 1,
        fontSize: 14,
        fontFamily: Medium,
        color: Colors.black,
    },
    title1: {
        fontSize: RFValue(15),
        fontFamily: Medium,
        color: Colors.black,
        marginTop: RFValue(5),
        marginHorizontal: 24,
    },
    dateInput: {
        width: widthPercentageToDP(90),
        height: heightPercentageToDP(6),
        backgroundColor: Colors.white,
        borderRadius: 10,
        borderColor: Colors.gray1,
        borderWidth: 1,
        paddingLeft: 10,
        paddingRight: 10,
        alignItems: 'center',
        marginTop: 10,
        flexDirection: 'row',
        marginBottom: 10,
    },
    dateInputText: {
        fontSize: RFValue(12),
        fontFamily: Medium,
        color: Colors.black,
        paddingLeft: 15,
    },
});
