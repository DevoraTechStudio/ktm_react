import { Image, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import Input from '../componets/input'
import { IMAGES } from '../constant/images'
import { launchImageLibrary } from 'react-native-image-picker'
import { RFValue } from 'react-native-responsive-fontsize'
import { Medium, Regular, SemiBold } from '../constant/styles'
import CustomButton from '../componets/button'
import CheckBox from 'react-native-check-box'

const OdometerMiles = ({ navigation }) => {
    const [frontImage, setFrontImage] = React.useState(null);
    const [isSealed, setIsSealed] = useState(false);
    const [isPadlocked, setIsPadlocked] = useState(false);
    const selectImage = () => {
        launchImageLibrary({ mediaType: 'photo' }, (response) => {
            if (response.assets && response.assets.length > 0) {
                setFrontImage(response.assets[0].uri);
            }
        });
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header
                back
                title={"Pre-Trip Checklist"}
            />
            <View style={{ marginTop: 30, marginHorizontal: 24 }}>
                <View>
                    <Input
                        // value={password}
                        // onChangeText={(text) =>{ setPassword(text),setPasswordError('')}}
                        iconSource={IMAGES.timer}
                        title={"Odometer Miles"}
                        placeholder="Enter Odometer Miles"
                        color={Colors.black}
                        marginHorizontal={1}
                        // endIcon={IMAGES.camera2}
                        validation={"*"}
                        // width={270}
                        // width="100%"

                    />
                </View>
                <Text
                    style={{
                        fontSize: 16,
                        color: Colors.black,
                        fontFamily: Medium,
                    }}
                >
                    Shipment Temperature<Text style={{color:Colors.red}}>*</Text> 
                </Text>

                <View style={{ backgroundColor: Colors.bluegray, backgroundColor: '#E6EFF7', borderRadius: 7, marginTop: RFValue(5) }}>
                    <View style={{ paddingVertical: Platform.OS == 'ios' && RFValue(10), borderWidth: 1, borderColor: Colors.gray1, borderRadius: 7, backgroundColor: '#FAFBFE', paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' }}>

                        <Image
                            source={IMAGES.temp}
                            style={{ height: 20, width: 20 }}
                        />
                        <TextInput placeholderTextColor={'#68778A'} style={{ fontFamily: Medium, color: Colors.bluegray, fontSize: 14, left: 5, paddingRight: 20, width: '85%' }} placeholder='Enter Temperature' />
                        {/* <Text style={{ fontFamily: Medium, color: Colors.bluegray, fontSize: 14, left: 5 }}>Enter Temperature</Text> */}
                    </View>
                    <View style={{ paddingVertical: RFValue(12), backgroundColor: '#E6EFF7', borderRadius: 7, paddingHorizontal: 20 }}>
                        <Text style={{ fontFamily: Regular, color: Colors.primary, fontSize: 13, }}>Note: Every 3 Hours Update Temperature</Text>
                    </View>
                </View>
                <View style={{ marginTop: 20, }}>
                    <View style={styles.checkboxContainer}>
                        <CheckBox
                            style={styles.checkbox}
                            onClick={() => setIsSealed(!isSealed)}
                            isChecked={isSealed}
                            rightText={"Sealed"}
                            rightTextStyle={styles.checkboxText}
                            checkedCheckBoxColor={Colors.primary}
                            uncheckedCheckBoxColor={Colors.primary}
                        />
                    </View>
                    <View style={styles.checkboxContainer}>
                        <CheckBox
                            style={styles.checkbox}
                            onClick={() => setIsPadlocked(!isPadlocked)}
                            isChecked={isPadlocked}
                            rightText={"Padlocked"}
                            rightTextStyle={styles.checkboxText}
                            checkedCheckBoxColor={Colors.primary}
                            uncheckedCheckBoxColor={Colors.primary}
                        />
                    </View>
                </View>
                {/* <View>
                    <Image
                        style={{ height: 171, width: 343, alignSelf: 'center', marginTop: 15, borderRadius: 7 }}
                        resizeMode='stretch'
                        source={frontImage ? { uri: frontImage } : IMAGES.miles}
                    />
                    {!frontImage && <TouchableOpacity
                        style={{ position: 'absolute', top: RFValue(75), backgroundColor: Colors.primary, borderRadius: 7, alignSelf: 'center' }}
                        onPress={() => selectImage('front')}
                    >
                        <Text style={{ color: Colors.white, paddingVertical: 10, paddingHorizontal: 30, fontFamily: Medium }}>Upload</Text>
                    </TouchableOpacity>}
                </View> */}

            </View>
            <View style={{ position: 'absolute', bottom: 20, width: '100%' }}>
                <CustomButton title={'Submit'} onPress={() => navigation.navigate("MapViewScreen")} />
            </View>
        </SafeAreaView>
    )
}

export default OdometerMiles

const styles = StyleSheet.create({
    checkboxContainer: {
        flexDirection: 'row',
        // alignItems: 'center',
        // marginVertical: 10,
        // backgroundColor:'red'
    },
    checkbox: {
        flex: 1,
        padding: 10,
    },
    checkboxText: {
        fontSize: 14,
        color: Colors.black,
        fontFamily: Regular,
    },

})