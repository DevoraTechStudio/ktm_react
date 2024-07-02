import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CustomButton from '../componets/button';
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import Input from '../componets/input';
import { launchImageLibrary } from 'react-native-image-picker';
import { IMAGES } from '../constant/images';
import { RFValue } from 'react-native-responsive-fontsize';
import { widthPercentageToDP } from 'react-native-responsive-screen';

const Stop = () => {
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
      title={"Stop"}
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

                        // width={'115%'}
                        // value={plateNumber}
                        // onChangeText={txt => {
                        //     setPlateNumber(txt);// Clear error when typing
                        // }}
                        validation={'*'}
                        title={'Live Location'}
                        placeholder="Description"
                        // error={plateNumberError}
                        width={widthPercentageToDP('86')}
                    />
                    {/* <TouchableOpacity onPress={OpenGallery} >
                        <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{ height: 50, width: 50, top: 7, borderRadius: 7 }} />
                    </TouchableOpacity> */}
                </View>
                <Input
                    // value={year}
                    // onChangeText={txt => {
                    //     setYear(txt);
                    //     setYearError(''); // Clear error when typing
                    // }}
                    validation={'*'}
                    title={'Reason'}
                    placeholder="Type here..."
                    // error={yearError}
                    width={widthPercentageToDP('85')}
                />
                <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
            <CustomButton onPress={()=>navigation.navigate("Expense")}  title={'Next'} width={widthPercentageToDP('85')} />
          </View>
    
</SafeAreaView>
  )
}

export default Stop

const styles = StyleSheet.create({})