import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import Input from '../componets/input'
import { IMAGES } from '../constant/images'
import { launchImageLibrary } from 'react-native-image-picker'
import { RFValue } from 'react-native-responsive-fontsize'
import { Medium } from '../constant/styles'
import CustomButton from '../componets/button'

const OdometerMiles = ({navigation}) => {
    const [frontImage, setFrontImage] = React.useState(null);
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
                title={"Odometer Miles"}
            />
            <View style={{ marginTop: 30 }}>
                <Input
                    // value={password}
                    // onChangeText={(text) =>{ setPassword(text),setPasswordError('')}}
                    title={"Odometer Miles"}
                    placeholder="Enter Odometer Miles"
                    color={Colors.black}

                />



                <View>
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
                </View>

            </View>
            <View style={{position:'absolute',bottom:20,width:'100%'}}>
            <CustomButton title={'Submit'} onPress={() => navigation.navigate("MapViewScreen")} />
      </View> 
       </SafeAreaView>
    )
}

export default OdometerMiles

const styles = StyleSheet.create({})