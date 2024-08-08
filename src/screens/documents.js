import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold, title } from "../constant/styles";
import { IMAGES } from "../constant/images";
import Modal from "react-native-modal";
import { launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";
import Documentss from "../componets/document";

const Documents = () => {
  const options = ["Trip Documents", "Expenses"];
  const [selectedOption, setSelectedOption] = useState("Trip Documents");

  // const [galleryImages, setGalleryImages] = useState({
  //   Tender: [],
  //   Proof: [],
  //   Lumper: [],
  //   Extra: [],
  //   last: [],
  // });

  const handleOption = (option) => {
    setSelectedOption(option);
  };
   const TripDetalis = () => {
  
    
    return (
      <>
        <ScrollView showsVerticalScrollIndicator={false}>
            <Documentss title={'Tender Confirmation'}/>
            <Documentss title={'Proof of Delivery'}/>
            <Documentss title={'Lumper Fee'}/>
            <Documentss title={'Extra Documents'}/>
      
        </ScrollView>
      </>
    );
  };

  const Expenseee = () => {
    const data = [
      { id: '1', isButton: false },
      { id: '2', isButton: true },
    ];
  
    const renderItem = ({ item }) => {
      if (item.isButton) {
        return (
          <Documentss  />
        );
      } 
    };
  
    return (
      <View>
        <FlatList
          bounces={false}
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={3}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  };
  
  return (
    <>
      <View style={{ flex: 1, backgroundColor: Colors.white }}>
        <View style={styles.optionContainer}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "Trip Documents" &&
                styles.selectedOptionButton,
            ]}
            onPress={() => handleOption("Trip Documents")}
          >
            <Text
              style={[
                styles.optionButtonText,
                selectedOption === "Trip Documents" &&
                  styles.selectedOptionButtonText,
              ]}
            >
              Trip Documents
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "Expenses" && styles.selectedOptionButton,
            ]}
            onPress={() => handleOption("Expenses")}
          >
            <Text
              style={[
                styles.optionButtonText,
                selectedOption === "Expenses" &&
                  styles.selectedOptionButtonText,
              ]}
            >
              Expenses
            </Text>
          </TouchableOpacity>
        </View>
        {/* <TripDetalis/> */}
        {selectedOption === "Trip Documents" ? (
          <TripDetalis />
        ) : selectedOption === "Expenses" ? (
          <Expenseee />
        ) : (
          []
        )}
      </View>
   
    </>
  );
};

export default Documents;

const styles = StyleSheet.create({
  optionContainer: {
    marginHorizontal: 24,
    // height: 46,
    // width: 230,
    borderWidth: 1,
    flexDirection: "row",
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 24,
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  optionButton: {
    justifyContent: "center",
    alignItems: "center",
    height: 36,
    flex: 1,
    // marginHorizontal: 2,
    borderRadius: 5,
  },
  selectedOptionButton: {
    backgroundColor: Colors.primary,
  },
  optionButtonText: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Medium,
  },
  selectedOptionButtonText: {
    color: Colors.white,
  },
  documentListContainer: {
    marginHorizontal: 24,
  },
  documentContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    height: 90,
    width: 90,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: 5,
    backgroundColor: Colors.litegray,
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
  // titleText: {
  //   fontSize: 14,
  //   fontFamily: Medium,
  //   color: Colors.black,
  //   marginTop: 15,
  // },
  // documentActions: {
  //   position: "absolute",
  //   right: 0,
  //   flexDirection: "row",
  //   marginTop: 7,
  // },
  // documentAction: {
  //   height: 30,
  //   width: 30,
  //   borderWidth: 1,
  //   borderRadius: 4,
  //   borderColor: Colors.border,
  //   justifyContent: "center",
  //   marginRight: 10,
  // },
  // documentDownload: {
  //   backgroundColor: Colors.primary,
  // },
  // documentActionIcon: {
  //   height: 16,
  //   width: 16,
  //   alignSelf: "center",
  // },
  // modal: {
  //   margin: 0,
  //   bottom: 0,
  //   position: "absolute",
  //   backgroundColor: Colors.white,
  //   width: "100%",
  //   borderRadius: 10,
  //   paddingVertical: 35,
  //   // marginTop:30
  // },
  // modalContent: {
  //   marginHorizontal: 24,
  //   // marginTop:-7
  // },
  // modalTitle: {
  //   fontSize: 15,
  //   fontFamily: SemiBold,
  //   color: Colors.black,
  // },
  // closeButton: {
  //   borderWidth: 1,
  //   borderRadius: 7,
  //   borderColor: Colors.primary,
  //   height: 40,
  //   width: 40,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   marginTop: -8,
  // },
  // closeIcon: {
  //   height: 24,
  //   width: 24,
  // },

  // priceImageRow: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   justifyContent: "space-between",
  //   marginVertical: 10,
  // },
  // cameraImage: {
  //   height: 50,
  //   width: 50,
  //   borderRadius: 7,
  //   top: 5,
  // },
  expenseText: {
    fontSize: 13,
    fontFamily: Regular,
    marginBottom: 5,
    color: Colors.gray7,
  },
  // modalAction: {
  //   padding: 10,
  //   fontSize: 16,
  //   color: Colors.primary,
  // },
  // modal2: {
  //   margin: 0,
  //   bottom: 70,
  //   position: "absolute",
  //   backgroundColor: Colors.white,
  //   // width: '100%',
  //   borderRadius: 10,
  //   // paddingVertical: 35,
  //   height: 160,
  //   // width:147,
  //   alignItems: "center",
  // },
  // modalContent2: {
  //   // marginHorizontal: 24,
  //   // alignItems:'center'
  //   marginLeft: "35%",
  // },
  // modalTitle2: {
  //   fontSize: 15,
  //   fontFamily: SemiBold,
  // },
  // modalAction2: {
  //   // padding: 10,
  //   fontSize: 13,
  //   color: Colors.black,
  //   fontFamily: Regular,
  //   paddingLeft: 10,
  //   marginTop: 10,
  // },
 
  // image: {
  //   height: 90,
  //   width: 90,
  //   borderRadius: 7,
  //   marginTop: 10,
  //   marginLeft: 24,
  // },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  // icon: {
  //   height: 22,
  //   width: 22,
  //   marginTop: 10,
  // },
});
