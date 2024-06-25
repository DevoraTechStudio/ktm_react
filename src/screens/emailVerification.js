
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Header from '../componets/header';
import Input from '../componets/input';
import CustomButton from '../componets/button';
import { bottamText, dis, title } from '../constant/styles';
import { Colors } from '../constant/colors';

const EmailVerification = ({ navigation }) => {
    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const validateEmail = (email) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    };

    const handleSendOtp = () => {
        if (!validateEmail(email)) {
            setEmailError("Please enter a valid email address.");
        } else {
            setEmailError("");
            navigation.navigate("Password",{mail:email});
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            {/* <StatusBar backgroundColor={Colors.white} barStyle={'dark-content'}/> */}
            <Header
                back
                title={"Verification Code"}
            />
            <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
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
            <CustomButton onPress={handleSendOtp} title={'Send OTP'} marginTop={30} />
            <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
        </SafeAreaView>
    )
}

export default EmailVerification

const styles = StyleSheet.create({
    title: {
        ...title
    },
    dis: {
        ...dis
    }
})
