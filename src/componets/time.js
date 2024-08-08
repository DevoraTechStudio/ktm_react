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
import { IMAGES } from "../constant/images";
  
  const Time = ({
    title,
    validation,
    value,
    onChange,
    width,
    iconSource,
    marginHorizontal,
    borderColor,
    error
  }) => {
    const [open, setOpen] = useState(false);
    const [time, setTime] = useState(null);
  
    const formatTime = (time) => {
      if (!time) return "HH:MM";
      const hours = time.getHours().toString().padStart(2, '0');
      const minutes = time.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    };
  
    return (
      <View>
        <View style={[styles.container]}>
          <View style={{flexDirection:'row',marginHorizontal:13}}>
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
              <Text style={[styles.dateText, time && { color: Colors.black }]}>
                {formatTime(time)}
              </Text>
            </View>
          </TouchableOpacity>
          <DatePicker
            modal
            open={open}
            date={time || new Date()}
            mode="time" // Set mode to time
            onConfirm={(selectedTime) => {
              setOpen(false);
              setTime(selectedTime);
              if (onChange) {
                onChange(selectedTime);
              }
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </View>
      </View>
    );
  };
  
  export default Time;
  
  const styles = StyleSheet.create({
    container: {
    //   marginHorizontal: 24,
    //   flex: 1,
    marginRight:10
    },
    title: {
      fontSize: 13,
      fontFamily: Medium,
      color: Colors.black,
      marginTop: 3,
    //   marginHorizontal:13
    },
    dateInput: {
      height: heightPercentageToDP(6),
      borderWidth: 1,
      borderRadius: 10,
      marginTop: 5,
      alignItems: "center",
      flexDirection: "row",
      backgroundColor: '#FAFBFE',
      fontSize: 13,
      marginHorizontal:13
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
  