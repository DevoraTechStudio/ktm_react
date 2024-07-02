import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Header from '../componets/header'
import Input from '../componets/input'
import { launchImageLibrary } from 'react-native-image-picker'
import { Colors } from '../constant/colors'
import { IMAGES } from '../constant/images'
import CustomButton from '../componets/button'
import { RFValue } from 'react-native-responsive-fontsize'
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'

const Proof = ({navigation}) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [plateNumber, setPlateNumber] = useState('');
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
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
    <Header
      back
      title={"Proof Of Delivery"}
    />
        <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        // backgroundColor: 'red',
                        marginRight: 24,marginTop:20
                    }}>
                    <Input

                        width={widthPercentageToDP(70)}
                        value={plateNumber}
                        onChangeText={txt => {
                            setPlateNumber(txt);// Clear error when typing
                        }}
                        validation={'*'}
                        title={'Upload Trailer Open Photo'}
                        placeholder="Description"
                        // error={plateNumberError}
                    />
                    <TouchableOpacity onPress={OpenGallery} >
                        <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{  height: heightPercentageToDP(6), width: heightPercentageToDP(6), top: 7, borderRadius: 7 }} />
                    </TouchableOpacity>
                </View>
                <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
            <CustomButton onPress={()=>navigation.navigate("Expense")}  title={'Next'} width={widthPercentageToDP('85')} />
          </View>
    </SafeAreaView>
  )
}

export default Proof

const styles = StyleSheet.create({})