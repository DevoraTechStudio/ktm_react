import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Colors } from '../constant/colors';
import { RFValue } from 'react-native-responsive-fontsize';
import { SemiBold } from '../constant/styles';
import { heightPercentageToDP } from 'react-native-responsive-screen';

const CustomButton = ({ title, position, marginBottom, onPress, marginTop, bottom, width, backgroundColor, color, marginHorizontal }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor: backgroundColor ? backgroundColor : Colors.primary,
                height: heightPercentageToDP(6),
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 10,
                position: position,
                marginBottom: marginBottom,
                marginHorizontal: marginHorizontal ? marginHorizontal : 24,
                marginTop: marginTop,
                bottom: bottom,
                width: width
            }}>
            <Text
                style={{
                    fontSize: RFValue(14),
                    fontFamily: SemiBold,
                    color: color ? color : Colors.white,
                }}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default CustomButton;

const styles = StyleSheet.create({});
