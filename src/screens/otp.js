import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { RFValue } from 'react-native-responsive-fontsize'
import OTPTextView from 'react-native-otp-textinput'
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import CustomButton from '../componets/button';
import { Medium, Regular, bottamText, dis, title } from '../constant/styles';
import Loader from '../componets/loder';
import axios from 'axios';
import apiConstant from '../api/apiConstant';

const Otp = ({ navigation,route }) => {
    const {mail}=route.params;
    const [otp, setOtp] = useState("");
    const [timer, setTimer] = useState(60);
    const [otpError, setOtpError] = useState("");
    const [loding, setloding] = useState(false);
    useEffect(() => {
        let intervalId;

        if (timer > 0) {
            intervalId = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        }

        return () => clearInterval(intervalId);
    }, [timer]);

    const handleResendOtp = () => {
        setTimer(60);
    };

    const handleVerifyOtp = () => {
        if (otp.length !== 4) {
            setOtpError("Please enter a valid 4-digit OTP.");
            return;
        }else{
            handleVerifyOtpapi();
        }

        // Perform verification logic here
        // For example, you can check the OTP against the one sent to the user

        // If OTP is valid, navigate to the next screen
        // navigation.navigate("Password");
    };
    const handleVerifyOtpapi = async () => {
        setloding(true);
        const requestData = { email: mail,otp:otp };
        axios({
            method: "post",
            url: apiConstant.verifyotp,
            data: requestData,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            },
        })
            .then((res) => {
                console.log("loginnnnn", res.data);
                setloding(false);
                if (res.data.success) {
                    console.log("successssssss",res.data);
                    navigation.navigate("Password", { mail: mail });
                } else {
                    // navigation.navigate("Password", { mail: mail });
                    console.log("loginfalsennnn");
                    setloding(false);
                    Alert.alert(res.data.message);
                }
            })
            .catch((err) => {
                setloding(false);
                console.log("errorrrrrr", err);
            });
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header
                back
                title={"Verification Code"}
            />
             {loding && <Loader />}
            <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
                <Text style={styles.title}>Email Verification</Text>
                <Text style={styles.dis}>
                    Please enter the 4 digit code sent to{" "}
                    <Text style={{ color: Colors.black }}>{mail}</Text>
                </Text>
            </View>
            <OTPTextView
                containerStyle={styles.iview}
                defaultValue={otp}
                handleTextChange={(txt)=>setOtp(txt)}
                tintColor={Colors.primary}
                inputCount={4}
                keyboardType="numeric"
                textInputStyle={styles.input}
                placeholder="*"
                placeholderTextColor={Colors.litegray}
            />
            {otpError ? <Text style={{ color: 'red', alignSelf: 'center', marginTop: 5 }}>{otpError}</Text> : null}
            <CustomButton onPress={handleVerifyOtp} title={'Verify'} marginTop={45} />
            <Text style={styles.resend}>
                {`00:${timer < 10 ? `0${timer}` : timer}`}
            </Text>
            {timer === 0 && (
                <Text onPress={handleResendOtp} style={[styles.resend, { color: Colors.black }]}>
                    Resend
                </Text>
            )}
            <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
        </SafeAreaView>
    );
};

export default Otp;

const styles = StyleSheet.create({
    title: {
        ...title
    },
    dis: {
        ...dis
    },
    resend: {
        fontSize: RFValue(15),
        fontFamily: Medium,
        color: Colors.textGray,
        alignSelf: "center",
        marginTop: RFValue(20),
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.litegray,
        borderRadius: 5,
        fontSize: 15,
        borderBottomWidth: 1,
        fontFamily: Regular,
        height: 50,
        width: 50,
    },
    iview: { marginTop: RFValue(10), width: "75%", alignSelf: 'center' }
});
