import {
    Dimensions,
    Image,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React from "react";
import { RFValue } from "react-native-responsive-fontsize";
import { useNavigation } from "@react-navigation/native";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { Colors } from "../constant/colors";

const Header = ({
    back,
    title,
    edit,
    plus,
    endimage
}) => {
    const navigation = useNavigation();
    const { width } = Dimensions.get("screen");
    return (
        <>
        <StatusBar backgroundColor={Colors.white} barStyle={'dark-content'}/>
        <View
            style={[
                styles.container,
                {
                    paddingBottom: 15,
                },
            ]}
        >
            {back && (
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{
                        borderWidth: 1,
                        borderRadius: 7,
                        borderColor: Colors.primary,
                        height: 30,
                        width: 30,
                        justifyContent: "center",
                        alignItems: "center",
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
            )}
            <Text
                style={{
                    color: Colors.black,
                    fontSize: RFValue(16),
                    fontFamily: SemiBold,
                    paddingLeft: 20,
                    flex: 1,
                }}
            >
                {title}
            </Text>
            {edit &&
                <TouchableOpacity onPress={() => navigation.navigate("EditProfile")} style={{ backgroundColor: Colors.primary, paddingHorizontal: 15, borderRadius: 7, height: 35, alignItems: 'center', justifyContent: 'center', position: 'absolute', right: 24, top: -2 }}>
                    <Text style={{ fontSize: 15, color: Colors.white, fontFamily: SemiBold }}>Edit Profile</Text>
                </TouchableOpacity>
            }
            {plus && (
                <TouchableOpacity
                    style={{
                        top:2,
                        // position: 'absolute',
                        right: -2,
                        // alignItems: "center",
                        // justifyContent: "center",
                    }}
                    onPress={plus}
                >
                    <Image
                        source={endimage}
                        style={{
                            height: 40,
                            width: 40,
                        }}
                    />
                </TouchableOpacity>
            )}
        </View>
        </>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        borderBottomWidth: 1.5,
        borderBottomColor: Colors.gray1,
        flexDirection: "row",
        height: RFValue(45),
        alignItems: 'center',
        marginTop: Platform.OS == 'android' ? 40 : 8
    },
});
