
import { Dimensions, Image, KeyboardAvoidingView, StatusBar, StyleSheet, Text, View, Platform, ScrollView, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { IMAGES } from '../constant/images';
import { Medium, bottamText, dis, title } from '../constant/styles';
import { RFValue } from 'react-native-responsive-fontsize';
import { Colors } from '../constant/colors';
import Input from '../componets/input';
import CustomButton from '../componets/button';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import apiConstant from '../api/apiConstant';
import axios from 'axios';
import Loader from '../componets/loder';

const { width, height } = Dimensions.get('window');

const EmailVerification = ({ navigation }) => {
    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");
    const [loding, setloding] = useState(false);
    const validateEmail = (email) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    };

    const handleSendOtp = () => {
        if (!validateEmail(email)) {
            setEmailError("Please enter a valid email address.");
        } else {
            setEmailError("");
            handleemailnApi();
        }
    };


    const handleemailnApi = async () => {
        setloding(true);
        const requestData = { email: email };
        axios({
            method: "post",
            url: apiConstant.confirmemail,
            data: requestData,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            },
        })
            .then((res) => {
                setloding(false);
                if (res.data.success) {
                    console.log("successssssss", res.data);
                    navigation.navigate("Otp", { mail: email });
                    // navigation.navigate("Password", { mail: email });
                } else {
                    // navigation.navigate("Otp", { mail: email });
                    console.log("loginfalsennnn",res.data);
                    setloding(false);
                    Alert.alert('Error',res.data.message);
                }
            })
            .catch((err) => {
                setloding(false);
                console.log("errorrrrrr", err);
                   Alert.alert('catch',err);
            });
    };
    return (
        <View style={{ flex: 1, backgroundColor: Colors.white }}>
            <StatusBar translucent backgroundColor="transparent" barStyle={'dark-content'} />
            {/* <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' && 'padding'} 
                // keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
            > */}
            {loding && <Loader />}
            <KeyboardAwareScrollView
                bounces={false}
                // enableOnAndroid
                extraScrollHeight={40}
                keyboardShouldPersistTaps="handled"
                style={styles.subContainer}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{
                        position: "absolute",
                        left: 24,
                        borderWidth: 1,
                        borderRadius: 7,
                        borderColor: Colors.primary,
                        height: 35,
                        width: 35,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: Colors.white,
                        zIndex: 30, top: 60
                    }}
                >
                    <Image
                        source={IMAGES.back}
                        style={{
                            height: 24,
                            width: 24,
                        }}
                    />
                </TouchableOpacity>
                {/* <ScrollView contentContainerStyle={{ flexGrow: 1 }}> */}
                <Image source={IMAGES.reset} style={{ height: height <= 700 ? '65%' : '58%', width: '100%', resizeMode: 'stretch', marginTop: height <= 700 ? -50 : 0 }} />
                <View style={{ marginHorizontal: 24, paddingBottom: 15 }}>
                    <Text style={styles.title}>Reset Password</Text>
                    <Text style={styles.dis}>Please enter your email address to recover your password</Text>
                </View>
                <Input
                    value={email}
                    onChangeText={(txt) => {
                        setEmail(txt);
                        setEmailError("");
                    }}
                    title={"E-mail"}
                    placeholder="Enter Email"
                    error={emailError}
                />
                <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
                    <CustomButton onPress={handleSendOtp} title={'Continue'} width={widthPercentageToDP('85')} />
                </View>
                <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
            </KeyboardAwareScrollView>
            {/* </ScrollView> */}
            {/* </KeyboardAvoidingView> */}
        </View>
    );
}

export default EmailVerification;

const styles = StyleSheet.create({
    title: {
        ...title
    },
    dis: {
        ...dis
    }, subContainer: {
        flex: 1,
        // paddingHorizontal: 16,
    },
    scrollContent: {
        flexGrow: 1,
        // justifyContent: 'center',
    },
})
