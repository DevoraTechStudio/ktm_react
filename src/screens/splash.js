import { Image, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { IMAGES } from '../constant/images'

const Splash = ({ navigation }) => {
    useEffect(() => {

        setTimeout(() => {
            navigation.replace('Started');
        }, 1000);

    }, []);

    return (
        <View style={{flex:1}}>
            <StatusBar translucent backgroundColor="transparent" barStyle={'dark-content'} />
            <Image source={IMAGES.splash} style={{ height: '100%', width: '100%' }} resizeMode='stretch' />
        </View>
    )
}

export default Splash

const styles = StyleSheet.create({})