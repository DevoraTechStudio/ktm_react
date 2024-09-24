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
import { IMAGES } from '../constant/images';
import Input from '../componets/input';
import CustomButton from '../componets/button';
import { launchImageLibrary } from 'react-native-image-picker';

const EditProfile = ({ navigation }) => {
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
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={'Edit Profile'} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ alignSelf: 'center', marginTop: 20 }}>
                    <TouchableOpacity style={{ zIndex: 30 }} onPress={OpenGallery}>
                        <Image
                            source={IMAGES.camera}
                            style={{ height: 140, width: 120, }}
                            resizeMode="stretch"
                        /></TouchableOpacity>
                    <Image
                        source={selectedImage ? { uri: selectedImage } : IMAGES.user}
                        style={{
                            height: 100,
                            width: 100,
                            borderRadius: 50,
                            position: 'absolute',
                            alignSelf: 'center',
                            top: 10,
                        }}
                    />
                </View>
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'Full Name'}
                    placeholder="Josh"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                {/* <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'Middle Name'}
                    placeholder="Brese"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'First Name'}
                    placeholder="Josh"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                /> */}
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'Email'}
                    placeholder="josh@gmail.com"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'Phone Number'}
                    placeholder="+1 1234556781"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    multiline={true}
                    style={{ height: 60 }}
                    title={'Address'}
                    placeholder="21, Palm - Mina Jebel Ali - Dubai - United
                Arab Emirates, 563289"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                <Input
                    // value={password}
                    // onChangeText={(txt) => {
                    //     setPassword(txt);
                    // }}
                    title={'Date of Birth'}
                    placeholder="12/12/1998"
                // secureTextEntry={show ? true : false}
                // rightIcon={show ? IMAGES.eyeoff : IMAGES.eye}
                // onPress={() => setShow(!show)}
                // color={Colors.black}
                // error={passwordError}
                />
                <CustomButton title={'Save'} marginTop={30} onPress={() => navigation.navigate("Profile")} />
                <View style={{ marginTop: 20 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default EditProfile;

const styles = StyleSheet.create({});
