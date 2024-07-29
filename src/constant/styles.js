import { Dimensions } from 'react-native';

import { Colors } from './colors';
import { RFValue } from 'react-native-responsive-fontsize';
import { heightPercentageToDP } from 'react-native-responsive-screen';
const { width, height } = Dimensions.get('screen');
const Regular = 'Lexend-Regular';
const Medium = 'Lexend-Medium';
const Bold = 'Lexend-Bold';
const SemiBold = 'Lexend-SemiBold';
// const Regular = 'WorkSans-Regular';
// const Medium = 'WorkSans-Medium';
// const Bold = 'WorkSans-Bold';
// const SemiBold = 'WorkSans-SemiBold';


const textStyle = {
    color: Colors.white,
    fontFamily: Medium,
    fontSize: RFValue(15),
};
const title = {
    color: Colors.black,
    fontFamily: SemiBold,
    fontSize: RFValue(18),
    marginTop: RFValue(10)
};
const dis = {
    color: Colors.textGray,
    fontFamily: Medium,
    fontSize: RFValue(13),
    marginTop: RFValue(4)
};
const bottamText = {
    color: Colors.black,
    fontFamily: SemiBold,
    fontSize: RFValue(13),
    position:'absolute',bottom:heightPercentageToDP(2.5),
    alignSelf:'center'
};

export {
    textStyle,
    Regular,
    Bold,
    Medium,
    SemiBold,
    title,
    dis,bottamText
};
