import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { Colors } from '../constant/colors';
import { Medium, Regular } from '../constant/styles';
import { heightPercentageToDP } from 'react-native-responsive-screen';

const Input = ({
  placeholder,
  onChangeText,
  value,
  iconSource,
  title,
  style,
  rightIcon,
  onPress,
  error,
  validation,
  width,
  tintColor,
  marginHorizontal,
  height,
  secureTextEntry,
  keyboardType,
  rightIconnn,
  autoCompleteType,
  textContentType,
  showSoftInputOnFocus,
  autoCorrect,
  contextMenuHidden,
  autoFocus,
  autoCapitalize,
  multiline,
  textAlignVertical,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <View style={{ marginHorizontal: marginHorizontal ? marginHorizontal : 24 }}>
      {title && (
        <Text style={styles.title}>
          {title}
          <Text style={{ color: Colors.red }}>{validation}</Text>
        </Text>
      )}
      <View
        style={[
          styles.container,
          style,
          isFocused && styles.focused,
          { width: width, backgroundColor: isFocused ? '#E6EFF7' : '#FAFBFE' },
        ]}
      >
        {iconSource && (
          <Image
            source={iconSource}
            style={[
              styles.img,
              { tintColor: isFocused ? Colors.primary : Colors.gray7 },
            ]}
          />
        )}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={Colors.gray7}
          placeholder={placeholder}
          style={[
            styles.input,
            { height: height ? height : heightPercentageToDP(6), flex: 1, textAlignVertical:textAlignVertical },
          ]}
          multiline={multiline}
          onFocus={handleFocus}
          onBlur={handleBlur}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCompleteType={autoCompleteType}
          textContentType={textContentType}
          autoFocus={autoFocus}
          contextMenuHidden={contextMenuHidden}
          showSoftInputOnFocus={showSoftInputOnFocus}
          autoCorrect={autoCorrect}
          autoCapitalize={autoCapitalize}
         
          {...rest}
        />
        {rightIconnn}
        {rightIcon && (
          <TouchableOpacity onPress={onPress}>
            <Image
              source={rightIcon}
              style={[
                styles.img,
                {
                  tintColor: tintColor
                    ? tintColor
                    : isFocused
                    ? Colors.primary
                    : Colors.textGray,
                },
              ]}
            />
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: RFValue(5),
  },
  focused: {
    borderColor: Colors.primary,
  },
  input: {
    flex: 1,
    color: Colors.black,
    fontFamily: Medium,
    height: heightPercentageToDP(6),
  },
  title: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: RFValue(3),
  },
  img: {
    height: RFValue(20),
    width: RFValue(20),
    marginRight: 10,
  },
  error: {
    color: Colors.red,
    fontSize: RFValue(10),
    fontFamily: Regular,
    marginTop: RFValue(1),
  },
});
