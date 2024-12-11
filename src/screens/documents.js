import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  PermissionsAndroid,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold, title } from "../constant/styles";
import { IMAGES } from "../constant/images";
import Modal from "react-native-modal";
import { launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";
import Documentss from "../componets/document";
import Expense from "./expense";
import Input from "../componets/input";
import CustomButton from "../componets/button";
import {
  heightPercentageToDP,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import api from "../api/apiCall";
import { getData } from "../utils/storeData";
import apiConstant from "../api/apiConstant";
import Loader from "../componets/loder";
import FileViewer from "react-native-file-viewer";
import RNFS from "react-native-fs";
const Documents = ({ route }) => {
  const { itemData } = route.params;
  const options = ["Trip Documents", "Expenses"];
  const [selectedOption, setSelectedOption] = useState("Trip Documents");
  const [isModalVisible, setModalVisible] = useState(false);
  const [base, setBase] = useState("");
  const [expenses, setExpenses] = useState(itemData.tripexpenses);
  const [loading, setLoading] = useState(false);
  // console.log("expenses", expenses);

  const [newExpense, setNewExpense] = useState({
    expensename: "",
    expenseprice: "",
    description: "",
    selectedImage: null,
    base: "",
  });
  const OpenGallery = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        setNewExpense({ ...newExpense, selectedImage: response.assets[0].uri });
        setBase(response.assets[0].base64);
      }
    });
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const handleOption = (option) => {
    setSelectedOption(option);
  };
  const TripDetalis = () => {
    return (
      <>
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
          <Documentss
            title={"Tender Confirmation"}
            typee={"tenderimg"}
            data={itemData.tenderimg}
            dataaaaa={itemData}
          />
          <Documentss
            title={"Proof of Delivery"}
            typee={"deliveryproof"}
            data={itemData.deliveryproof}
            dataaaaa={itemData}
          />
          <Documentss
            title={"Lumper Fee"}
            typee={"lumperfee"}
            data={itemData.lumperfee}
            dataaaaa={itemData}
          />
          <Documentss
            title={"Extra Documents"}
            typee={"extradoc"}
            data={itemData.extradoc}
            dataaaaa={itemData}
          />
        </ScrollView>
      </>
    );
  };
  const renderExpenseItem = ({ index, item }) => {
    console.log("itemitem", item);

    return (
      // <View key={index} style={styles.itemContainer}>

      <View
        style={{
          borderWidth: 1,
          borderColor: Colors.border,
          marginTop: 24,
          borderRadius: 7,
          padding: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            borderBottomWidth: 1,
            borderColor: Colors.border,
            padding: 7,
          }}
        >
          <Text style={styles.expenseText}>Category</Text>
          <Text
            style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}
          >
            {item.expensename}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            borderBottomWidth: 1,
            borderColor: Colors.border,
            padding: 7,
            marginTop: 7,
            alignItems: "center",
          }}
        >
          <Text style={styles.expenseText}>Price</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {item.selectedImage ? (
              <Image
                source={{ uri: item.selectedImage }}
                style={{
                  width: 40,
                  height: 40,
                  marginRight: 10,
                  borderRadius: 5,
                  borderWidth: 1, borderColor: Colors.gray
                }}
              />
            ) : (
              <Image
                source={{ uri: `${apiConstant.image}${item.tripexpenses}` }}
                style={{
                  width: 40,
                  height: 40,
                  marginRight: 10,
                  borderRadius: 5, borderWidth: 1, borderColor: Colors.gray
                }}
              />
            )}
            <Text
              style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}
            >
              ${item.expenseprice}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 7,
            marginTop: 7,
          }}
        >
          <Text style={styles.expenseText}>Description</Text>
          <Text
            style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}
          >
            {item.description}
          </Text>
        </View>
      </View>
      // </View>
    );
  };
  const Expenseee = () => {
    return (
      <View style={{ flex: 1 }}>
        <CustomButton
          onPress={() => setModalVisible(true)}
          // onPress={addExpense}
          title={"Add Expense"}
          marginTop={15}
        />
        {/* <TouchableOpacity
          style={styles.addContainer}
        >
          <Image style={styles.addIcon} source={IMAGES.image2} />
        </TouchableOpacity> */}
        <FlatList
          data={expenses}
          renderItem={renderExpenseItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20, }}
        />
        {/* <View style={{  }} /> */}
        {/* <Expense /> */}
        {/* <Documentss typee={'expenseimg'} data={itemData.tripexpenses} dataaaaa={itemData} /> */}
        {/* <FlatList
          bounces={false}
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={3}
          showsHorizontalScrollIndicator={false}
        /> */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Modal
            isVisible={isModalVisible}
            // onBackdropPress={toggleModal}
            onBackButtonPress={toggleModal}
            style={styles.modal}
          >

            <View style={styles.modalContent}>
              <View
                style={{ flexDirection: "row", justifyContent: "space-between" }}
              >
                <Text style={styles.modalTitle}>Add New Expense</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={toggleModal}
                >
                  <Image source={IMAGES.close} style={styles.closeIcon} />
                </TouchableOpacity>
              </View>

              <Input
                validation={"*"}
                title={"Category"}
                placeholder="Type here..."
                width={wp("87%")}
                marginHorizontal={1}
                value={newExpense.expensename}
                onChangeText={(txt) =>
                  setNewExpense({ ...newExpense, expensename: txt })
                }
              />
              <View style={styles.priceImageRow}>
                <Input
                  iconSource={IMAGES.dollar2}
                  width={wp("70%")}
                  value={newExpense.expenseprice}
                  onChangeText={(txt) =>
                    setNewExpense({ ...newExpense, expenseprice: txt })
                  }
                  validation={"*"}
                  title={"Price"}
                  placeholder="Enter Price"
                  marginHorizontal={1}
                // keyboardType={"number-pad"}
                />
                <TouchableOpacity onPress={OpenGallery}>
                  <Image
                    resizeMode="stretch"
                    source={
                      newExpense.selectedImage
                        ? { uri: newExpense.selectedImage }
                        : IMAGES.image
                    }
                    style={[
                      styles.cameraImage,
                      { borderRadius: newExpense.selectedImage && 7 },
                    ]}
                  />
                </TouchableOpacity>
              </View>
              <Input
                validation={"*"}
                title={"Description"}
                placeholder="Type here..."
                width={wp("87%")}
                marginHorizontal={1}
                onChangeText={(txt) =>
                  setNewExpense({ ...newExpense, description: txt })
                }
              />
            </View>
            <CustomButton onPress={addExpense} title={"Submit"} marginTop={15} />
          </Modal>
        </KeyboardAvoidingView>
      </View>
    );
  };
  const addExpense = () => {
    console.log("hfghgghghghgh");
    console.log(newExpense.expenseprice, "plateNumber");
    console.log(newExpense.selectedImage, "selectedImage");
    console.log(newExpense.expensename, "category");
    console.log(newExpense.description, "description");

    if (
      newExpense.selectedImage &&
      newExpense.expenseprice &&
      newExpense.description &&
      newExpense.expensename
    ) {
      setExpenses([...expenses, newExpense]);
      Handexpence();
      setNewExpense({
        expensename: "",
        expenseprice: "",
        description: "",
        selectedImage: null,
      });
      toggleModal();
    } else {
      alert("Please fill in all required fields.");
    }
  };
  const Handexpence = async () => {
    // setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: itemData._id,
      expensename: newExpense.expensename,
      expenseprice: newExpense.expenseprice,
      description: newExpense.description,
      expenseimg: `data:image/jpeg;base64,${base}`,
    };
    try {
      // setLoding(false);
      const res = await api.expense(requestData);
      // console.log("@@@@@@@@@@@@", requestData);
      console.log("@@@@@@@@@@@@", res.data);
      if (res.data.success) {
        // navigation.navigate("Expense");
      } else {
        // setLoding(false);
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      // setLoding(false);
    }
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
        {loading && <Loader />}
        {/* <TripDetalis/> */}
        {selectedOption == "Trip Documents" ? (
          <TripDetalis />
        ) : selectedOption == "Expenses" ? (
          <Expenseee />
        ) : (
          []
        )}
        <View style={{ marginBottom: 20 }} />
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
  addContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    height: 90,
    width: 90,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.litegray,
    marginLeft: 24,
  },
  addIcon: {
    height: 24,
    width: 24,
  },
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    height: "95%",
    borderRadius: 10,
    paddingBottom: 35,
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  closeButton: {
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
  cameraImage: {
    height: heightPercentageToDP(6),
    width: heightPercentageToDP(6),

    top: 5,
  },
  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  itemContainer: {
    marginLeft: 24,
    height: 90,
    width: 90,
    borderRadius: 7,
    overflow: "hidden",
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "center",
    backgroundColor: Colors.litegray,
  },
  image: {
    height: "100%",
    width: "100%",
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
