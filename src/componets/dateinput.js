import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import DatePicker from "react-native-date-picker";
import { Colors } from "../constant/colors";
import { Medium } from "../constant/styles";
import { heightPercentageToDP } from "react-native-responsive-screen";

const DateInput = ({
  title,
  validation,
  value,
  onChange,
  width,
  iconSource,
  marginHorizontal,
  borderColor,
  error,
  flex
}) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(null);

  const formatDate = (date) => {
    if (!date) return "MM/DD/YYYY";
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  };

  return (
    <View style={{ flex:flex?0:1}}>
      <View style={[styles.container,{  flex:flex?0:1}]}>
        <View style={{ flexDirection: "row" }}>
          <Text style={[styles.title]}>{title}</Text>
          <Text style={{ color: Colors.red, fontFamily: Medium, marginTop: 3 }}>
            {validation}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.dateInput,
            {
              width: width ? width : 159,
              borderColor: error ? Colors.red : Colors.border,
            },
          ]}
          onPress={() => setOpen(true)}
        >
          {iconSource && (
            <Image
              source={iconSource}
              style={[styles.dateIcon]}
            />
          )}
          <View style={{ marginHorizontal: marginHorizontal ? marginHorizontal : 0 }}>
            <Text style={[styles.dateText, date && { color: Colors.black }]}>
              {formatDate(date)}
            </Text>
          </View>
        </TouchableOpacity>
        <DatePicker
          modal
          open={open}
          date={date || new Date()}
          mode="date"
          onConfirm={(selectedDate) => {
            setOpen(false);
            onChange(selectedDate);
            setDate(selectedDate) // Pass the selected date back to the parent component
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
   
  },
  title: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 3,
  },
  dateInput: {
    height: heightPercentageToDP(6),
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 5,
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: '#FAFBFE',
    marginTop: 5,
    fontSize:13
  },
  dateIcon: {
    height: 20,
    width: 20,
    marginHorizontal: 7,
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
