import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import React, { useState } from "react";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import Header from "../componets/header";
import CustomButton from "../componets/button";

const DocumentList = () => {
  //   const options = ['Trip Documents', 'Expenses'];
  const [selectedOption, setSelectedOption] = useState(null);

  const tripDocuments = [
    { title: "Lease Agreement", name: "leaseagreement.pdf", icon: IMAGES.pdf },
    {
      title: "Rules and Regulation",
      name: "rulesandregulation.pdf",
      icon: IMAGES.pdf,
    },
    { title: "Insurance", name: "insurance.pdf", icon: IMAGES.pdf },
    { title: "Drug Test", name: "drugtest.pdf", icon: IMAGES.pdf },
    { title: "Lease Agreement", name: "leaseagreement.pdf", icon: IMAGES.pdf },
    {
      title: "Rules and Regulation",
      name: "rulesandregulation.pdf",
      icon: IMAGES.pdf,
    },
    { title: "Insurance", name: "insurance.pdf", icon: IMAGES.pdf },
    { title: "Drug Test", name: "drugtest.pdf", icon: IMAGES.pdf },
  ];

  const renderDocument = ({ item }) => (
    <View>
      {item.title && (
        <Text style={styles.titleText}>
          {item.title}
          <Text style={{ color: Colors.red, fontFamily: Medium }}>*</Text>
        </Text>
      )}
      <View style={styles.documentContainer}>
        <View style={styles.documentRow}>
          <Image style={styles.documentIcon} source={item.icon} />
          <View style={styles.documentTextContainer}>
            <Text style={styles.documentText}>{item.name}</Text>
          </View>
          <View style={styles.documentActions}>
            <View style={styles.documentAction}>
              <Image
                style={styles.documentActionIcon}
                tintColor={Colors.black}
                source={IMAGES.eye}
              />
            </View>
            <View style={[styles.documentAction, styles.documentDownload]}>
              <Image
                style={styles.documentActionIcon}
                tintColor={Colors.white}
                source={IMAGES.download}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header back title={"Documents"} />

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ marginHorizontal: 24, paddingBottom: 10 }}
        data={tripDocuments}
        renderItem={renderDocument}
        keyExtractor={(item, index) => index.toString()}
        // ListFooterComponent={() => {
        //   return (

        //   )
        // }}
      />
      <View style={{ position: "relative", bottom: 5, marginHorizontal: 24 }}>
        <TouchableOpacity
          style={{
            height: 45,
            backgroundColor: Colors.primary,
            borderRadius: 7,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            marginTop: 24,
            overflow: "hidden",
          }}
        >
          <Text
            style={{
              color: Colors.white,
              fontFamily: SemiBold,
              fontSize: 15,
              right: 20,
            }}
          >
            All Documents Download
          </Text>
          <View
            style={{
              height: 51,
              paddingHorizontal: 13,
              position: "absolute",
              right: 0,
              backgroundColor: "#00569C",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              style={{ height: 25, width: 25 }}
              tintColor={Colors.white}
              source={IMAGES.download}
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DocumentList;

const styles = StyleSheet.create({
  optionsContainer: {
    flexDirection: "row",
    marginTop: 24,
  },
  option: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    marginLeft: 24,
  },
  selectedOption: {
    backgroundColor: Colors.primary,
  },
  optionText: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Medium,
  },
  selectedOptionText: {
    color: Colors.white,
  },
  documentListContainer: {
    marginHorizontal: 24,
    flex: 1,
    backgroundColor: "red",
  },
  documentContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    height: 62,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: "center",
    paddingLeft: 5,
  },
  documentRow: {
    flexDirection: "row",
  },
  documentIcon: {
    height: 45,
    width: 45,
  },
  documentTextContainer: {
    justifyContent: "center",
    marginLeft: 10,
  },
  documentText: {
    fontSize: 14,
    fontFamily: Regular,
    color: Colors.black,
  },
  documentActions: {
    position: "absolute",
    right: 0,
    flexDirection: "row",
    marginTop: 7,
  },
  documentAction: {
    height: 30,
    width: 30,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: Colors.border,
    justifyContent: "center",
    marginRight: 10,
  },
  documentDownload: {
    backgroundColor: Colors.primary,
  },
  documentActionIcon: {
    height: 16,
    width: 16,
    alignSelf: "center",
  },
  titleText: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 20,
  },
});
