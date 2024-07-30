import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import DatePicker from "react-native-date-picker";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "../constant/colors";
import { Medium, Regular } from "../constant/styles";
import { IMAGES } from "../constant/images";
import { heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-screen";

const DateInput = ({ title, validation,error, value, onChange,width ,iconSource,marginHorizontal,marginBotto}) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };
  return (
 <View style={{flex:1}}>
      <View style={[styles.container,{}]}>
        <View style={{ flexDirection: "row"}}>
          <Text style={[styles.title,{}]}>{title}</Text>
          <Text style={{ color: Colors.red, fontFamily: Medium ,marginTop:3}}>
            {validation}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.dateInput,{width: width ? width : 159}]}
          onPress={() => setOpen(true)}
        >
          {iconSource && (
          <Image
            source={iconSource}
            style={[
              styles.dateIcon,
              { tintColor: isFocused ? Colors.primary : Colors.gray7 },
            ]}
          />
        )}
        <View style={{marginHorizontal:marginHorizontal ? marginHorizontal : 0 }}>
          <Text style={[styles.dateText, date && { color: Colors.black,}]}>
            {date ? date.toLocaleDateString() : "DD/MM/YYYY"}
          </Text>
          </View>
        </TouchableOpacity>
        {/* {error && <Text style={styles.errorText}>{error}</Text>} */}
        <DatePicker
          modal
          open={open}
          date={date || new Date()}
          mode="date"
          onConfirm={(selectedDate) => {
            setOpen(false);
            setDate(selectedDate);
          }}
          onCancel={() => {
            setOpen(false);
          }}
        />
      </View>
      </View>
  );
};

export default DateInput;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    flex: 1,


  },
  title: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop:3,
   
  },
  dateInput: {
    height: heightPercentageToDP(6),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: Colors.border,
    marginTop: 5,
    alignItems: "center",
    flexDirection: "row",
    backgroundColor:'#FAFBFE',
    marginTop:5,
  
  },
  dateIcon: {
    height: 20,
    width: 20,
    marginHorizontal: 10,
  },
  dateText: {
    color: Colors.gray7,
    fontFamily: Medium,
    
  },
  errorText: {
    color: Colors.red,
    marginTop: 5,
},
});
