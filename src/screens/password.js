import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constant/colors';
import { bottamText, dis, title } from '../constant/styles';
import { IMAGES } from '../constant/images';
import Header from '../componets/header';
import Input from '../componets/input';
import CustomButton from '../componets/button';

const Password = ({ navigation, route }) => {
    const { mail } = route.params;
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(true);
    const [showConfirmPassword, setShowConfirmPassword] = useState(true);
    const [passwordError, setPasswordError] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");

    const validatePassword = () => {
        if (password.length < 6) {
            setPasswordError("Password must be at least 6 characters long.");
            return false;
        } else {
            setPasswordError("");
            return true;
        }
    }

    const validateConfirmPassword = () => {
        if (confirmPassword !== password) {
            setConfirmPasswordError("Passwords do not match.");
            return false;
        } else {
            setConfirmPasswordError("");
            return true;
        }
    }

    const onSavePressed = () => {
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();

        if (isPasswordValid && isConfirmPasswordValid) {
            navigation.navigate("Login");
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={"New Password"} />
            <View style={{ marginHorizontal: 24, paddingBottom: 30 }}>
                <Text style={styles.title}>Enter new password</Text>
                <Text style={styles.dis}>You are changing password on{'\n'}<Text style={{ color: Colors.black }}>{mail}</Text></Text>
            </View>
            <Input
                value={password}
                onChangeText={(text) =>{ setPassword(text),setPasswordError('')}}
                title={"Password"}
                placeholder="Password"
                secureTextEntry={showPassword}
                rightIcon={showPassword ? IMAGES.eyeoff : IMAGES.eye}
                onPress={() => setShowPassword(!showPassword)}
                color={Colors.black}
            />
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
            <Input
                value={confirmPassword}
                onChangeText={(text) => {setConfirmPassword(text),setConfirmPasswordError('')}}
                title={"Confirm Password"}
                placeholder="Confirm Password"
                secureTextEntry={showConfirmPassword}
                rightIcon={showConfirmPassword ? IMAGES.eyeoff : IMAGES.eye}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                color={Colors.black}
            />
            {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}
            <CustomButton onPress={onSavePressed} title={'Save'} marginTop={30} />
            <Text style={bottamText}>Kathmandu Logistics LLC Copyright</Text>
        </SafeAreaView>
    )
}

export default Password

const styles = StyleSheet.create({
    title: {
        ...title
    },
    dis: {
        ...dis
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
        marginLeft:24
    },
});
