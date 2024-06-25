import { Dimensions } from 'react-native';

import { Colors } from './colors';
import { RFValue } from 'react-native-responsive-fontsize';
const { width, height } = Dimensions.get('screen');
const Regular = 'WorkSans-Regular';
const Medium = 'WorkSans-Medium';
const Bold = 'WorkSans-Bold';
const SemiBold = 'WorkSans-SemiBold';


const textStyle = {
    color: Colors.white,
    fontFamily: Medium,
    fontSize: RFValue(15),
};
const title = {
    color: Colors.black,
    fontFamily: SemiBold,
    fontSize: RFValue(20),
    marginTop: RFValue(24)
};
const dis = {
    color: Colors.textGray,
    fontFamily: Medium,
    fontSize: RFValue(14),
    marginTop: RFValue(5)
};
const bottamText = {
    color: Colors.black,
    fontFamily: SemiBold,
    fontSize: RFValue(15),
    position:'absolute',bottom:10,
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
