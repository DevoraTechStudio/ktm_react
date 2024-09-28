// // import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// // import React, { useState } from 'react'
// // import { Colors } from '../constant/colors'
// // import Header from '../componets/header'
// // import Input from '../componets/input'
// // import { RFValue } from 'react-native-responsive-fontsize'
// // import { widthPercentageToDP } from 'react-native-responsive-screen'
// // import CustomButton from '../componets/button'
// // import { launchImageLibrary } from 'react-native-image-picker'
// // import { IMAGES } from '../constant/images'

// // const Expense = () => {
// //     const [selectedImage, setSelectedImage] = useState(null);
// //     const [plateNumber, setPlateNumber] = useState('');
// //     const OpenGallery = () => {
// //         const options = {
// //             title: 'Image Picker',
// //             mediaType: 'photo',
// //             quality: 0.5,
// //         };
// //         launchImageLibrary(options, response => {
// //             if (!response.didCancel && response.assets) {
// //                 setSelectedImage(response.assets[0].uri);
// //                 console.log('Response.assets', response.assets);
// //             }
// //         });
// //     };
// //   return (
// //     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
// //     <Header
// //       back
// //       title={"Trip Expense"}
// //     />
// //      <View
// //                     style={{
// //                         flexDirection: 'row',
// //                         justifyContent: 'space-between',
// //                         alignItems: 'center',
// //                         // backgroundColor: 'red',
// //                         marginRight: 24,marginTop:20
// //                     }}>
// //                     <Input

// //                         width={'115%'}
// //                         value={plateNumber}
// //                         onChangeText={txt => {
// //                             setPlateNumber(txt);// Clear error when typing
// //                         }}
// //                         validation={'*'}
// //                         title={'Upload Trailer Open Photo'}
// //                         placeholder="Description"
// //                         // error={plateNumberError}
// //                     />
// //                     <TouchableOpacity onPress={OpenGallery} >
// //                         <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{ height: 50, width: 50, top: 7, borderRadius: 7 }} />
// //                     </TouchableOpacity>
// //                 </View>
// //                 <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
// //             <CustomButton onPress={()=>navigation.navigate("Expense")}  title={'Next'} width={widthPercentageToDP('85')} />
// //           </View>
// //     </SafeAreaView>
// //   )
// // }

// // export default Expense

// // const styles = StyleSheet.create({})import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image, ScrollView } from 'react-native'
// import React, { useState } from 'react'
// import { Colors } from '../constant/colors'
// import Header from '../componets/header'
// import Input from '../componets/input'
// import { RFValue } from 'react-native-responsive-fontsize'
// import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'
// import CustomButton from '../componets/button'
// import { launchImageLibrary } from 'react-native-image-picker'
// import { IMAGES } from '../constant/images' // Ensure you import your images correctly
// import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

// const Expense = ({navigation}) => {
//     const [expenses, setExpenses] = useState([{ selectedImage: null, plateNumber: '' }]);

//     const OpenGallery = (index) => {
//         const options = {
//             title: 'Image Picker',
//             mediaType: 'photo',
//             quality: 0.5,
//         };
//         launchImageLibrary(options, response => {
//             if (!response.didCancel && response.assets) {
//                 const newExpenses = [...expenses];
//                 newExpenses[index].selectedImage = response.assets[0].uri;
//                 setExpenses(newExpenses);
//                 console.log('Response.assets', response.assets);
//             }
//         });
//     };

//     const addExpense = () => {
//         setExpenses([...expenses, { selectedImage: null, plateNumber: '' }]);
//     };

//     return (
//         <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//             <Header
//                 back
//                 title={"Trip Expense"}
//                 plus
//             />

//             <ScrollView>
//                 {/* {expenses.map((expense, index) => (
//                     <>
//                     <View
//                         key={index}
//                         style={{

//                             // alignItems: 'center',
//                             marginRight: 24,
//                             marginTop: 20,
//                         }}>
//                             <View style={{ flexDirection: 'row',
//                              alignItems: 'center',
//                             justifyContent: 'space-between',}}>
//                         <Input
//                             width={widthPercentageToDP(70)}
//                             value={expense.plateNumber}
//                             onChangeText={txt => {
//                                 const newExpenses = [...expenses];
//                                 newExpenses[index].plateNumber = txt;
//                                 setExpenses(newExpenses);
//                             }}
//                             validation={'*'}
//                             title={'Price'}
//                             placeholder="Enter Price"
//                         />
//                         <TouchableOpacity onPress={() => OpenGallery(index)}>
//                             <Image source={expense.selectedImage ? { uri: expense.selectedImage } : IMAGES.camera1} style={{ height: heightPercentageToDP(6), width: heightPercentageToDP(6), top: 4, borderRadius: 7 }} />
//                         </TouchableOpacity>
//                     </View>
//                     <Input
//                     // value={year}
//                     // onChangeText={txt => {
//                     //     setYear(txt);
//                     //     setYearError(''); // Clear error when typing
//                     // }}
//                     validation={'*'}
//                     title={'Description'}
//                     placeholder="Type here..."
//                     // error={yearError}
//                     width={widthPercentageToDP('85')}
//                 />
//                     </View>

//                     </>
//                 ))} */}

//             </ScrollView>
//             <TouchableOpacity onPress={addExpense}
//                 // style={{ marginTop: 20, alignSelf: 'center' }}
//                 style={{ position: 'absolute', bottom: RFValue(90), alignSelf: 'center' }}
//                 >
//                     <Text style={{ fontSize: RFValue(20), color: Colors.primary }}>+ Add Expense</Text>
//                 </TouchableOpacity>

//             <View style={{ position: 'absolute', bottom: RFValue(20), alignSelf: 'center' }}>
//                 <CustomButton onPress={() => navigation.navigate("Home")} title={'Delivery Complete'} width={widthPercentageToDP('85')} />
//             </View>
//         </SafeAreaView>
//     )
// }

// export default Expense

// const styles = StyleSheet.create({})

import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import Input from "../componets/input";
import { RFValue } from "react-native-responsive-fontsize";
import {
  heightPercentageToDP,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import CustomButton from "../componets/button";
import { launchImageLibrary } from "react-native-image-picker";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import SelectDropdown from "react-native-select-dropdown";
import api from "../api/apiCall";
import { getData } from "../utils/storeData";

const Expense = ({ navigation, route }) => {
  const { tripid } = route.params || {};
  const [expenses, setExpenses] = useState([]);
  const [isModalVisible, setModalVisible] = useState(true);
  const [base, setBase] = useState('');
  const [newExpense, setNewExpense] = useState({
    category: "",
    plateNumber: "",
    description: "",
    selectedImage: null,
    base: '',
  });
  const [typeselectedItem, settypeSelectedItem] = useState("Select");
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const handleSelectItem = (selectedItem, index) => {
    settypeSelectedItem(selectedItem);
    setNewExpense({ ...newExpense, category: selectedItem.title });
  };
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

  const addExpense = () => {
    console.log('hfghgghghghgh');

    console.log(newExpense.plateNumber, "plateNumber");
    console.log(newExpense.selectedImage, "selectedImage");
    console.log(newExpense.category, "category");
    console.log(newExpense.description, "description");

    if (
      newExpense.selectedImage &&
      newExpense.plateNumber &&
      newExpense.description &&
      newExpense.category
    ) {
      setExpenses([...expenses, newExpense]);
      Handexpence();
      setNewExpense({
        category: "",
        plateNumber: "",
        description: "",
        selectedImage: null,
      });
      toggleModal();
    } else {
      alert("Please fill in all required fields.");
    }
  };

  // const renderExpenseItem = ({ item }) => (
  //     <View style={{ borderWidth: 1, borderColor: Colors.border, marginTop: 24, borderRadius: 7, padding: 20 }}>
  //         <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: Colors.border, padding: 7 }}>
  //             <Text style={styles.expenseText}>Category</Text>
  //             <Text style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}>{item.category}</Text>
  //         </View>
  //         <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: Colors.border, padding: 7, marginTop: 15 }}>
  //             <Text style={styles.expenseText}>Price</Text>
  //             <Text style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}>{item.plateNumber}</Text>
  //         </View>
  //         <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 7, marginTop: 7 }}>
  //             <Text style={styles.expenseText}>Description</Text>
  //             <Text style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}>{item.description}</Text>
  //         </View>
  //     </View>
  // );
  const renderExpenseItem = ({ item }) => (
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
          {item.category}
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
          {item.selectedImage && (
            <Image
              source={{ uri: item.selectedImage }}
              style={{
                width: 40,
                height: 40,
                marginRight: 10,
                borderRadius: 5,
              }}
            />
          )}
          <Text
            style={{ color: Colors.black, fontSize: 13, fontFamily: Regular }}
          >
            ${item.plateNumber}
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
  );

  // Conditionally render image if expenses list is empty
  const renderEmptyScreenImage = () => {
    if (expenses.length === 0) {
      return (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Image
            source={IMAGES.empty}
            style={{
              width: 390,
              height: 333,
              alignSelf: "center",
              justifyContent: "center",
              marginTop: 40,
            }}
          />
          <Text
            style={{
              marginTop: 20,
              fontSize: 20,
              fontFamily: Medium,
              color: Colors.black,
            }}
          >
            No Expense Add
          </Text>
          <Text
            style={{
              marginTop: 10,
              fontSize: 13,
              fontFamily: Medium,
              color: Colors.gray7,
            }}
          >
            Please add trip expense
          </Text>
        </View>
      );
    }
    return null;
  };


  const Handexpence = async () => {
    // setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: tripid,
      expensename: newExpense.category,
      expenseprice: newExpense.plateNumber,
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
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Trip Expense"}
        endimage={IMAGES.plus}
        plus={toggleModal}
        onback={() => navigation.navigate("Home")}
      />
      {/* Conditionally render empty screen image */}
      {renderEmptyScreenImage()}
      {/* List of Added Expenses */}
      <FlatList
        data={expenses}
        renderItem={renderExpenseItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
      />
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}>
          <View style={styles.modalContent}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={styles.modalTitle}>Add New Expense</Text>
              <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
            {/* <Text
            style={{ fontFamily: Medium, fontSize: 14, color: Colors.black, marginTop: 15 }}
          >
            Category
            <Text style={{ color: Colors.red, fontFamily: Medium }}>*</Text>
          </Text>
          <SelectDropdown
            data={[
              { title: "Fuel" },
              { title: "Food" },
              { title: "Lodging" },
              { title: "Miscellaneous" },
            ]}
            onSelect={handleSelectItem}
            renderButton={(item, isOpened) => (
              <View style={styles.dropdownButtonStyle}>
                <Text
                  style={[
                    styles.dropdownButtonTxtStyle,
                    {
                      color: typeselectedItem.title
                        ? Colors.black
                        : Colors.gray7,
                    },
                  ]}
                >
                  {typeselectedItem.title ? typeselectedItem.title : "Select"}
                </Text>
                <Image
                  source={IMAGES.down}
                  style={{
                    height: 24,
                    width: 24,
                    tintColor: Colors.black,
                  }}
                />
              </View>
            )}
            renderItem={(item, index, isSelected) => (
              <View
                style={[
                  styles.dropdownItemStyle,
                  isSelected && { backgroundColor: Colors.white },
                ]}
              >
                <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
              </View>
            )}
            showsVerticalScrollIndicator={false}
            dropdownStyle={styles.dropdownMenuStyle}
          /> */}
            <Input
              validation={"*"}
              title={"Category"}
              placeholder="Type here..."
              width={wp("87%")}
              marginHorizontal={1}
              value={newExpense.category}
              onChangeText={(txt) =>
                setNewExpense({ ...newExpense, category: txt })
              }
            />
            <View style={styles.priceImageRow}>
              <Input
                iconSource={IMAGES.dollar2}
                width={wp("70%")}
                value={newExpense.plateNumber}
                onChangeText={(txt) =>
                  setNewExpense({ ...newExpense, plateNumber: txt })
                }
                validation={"*"}
                title={"Price"}
                placeholder="Enter Price"
                marginHorizontal={1}
                keyboardType={'number-pad'}
              />
              <TouchableOpacity onPress={OpenGallery}>
                <Image
                  resizeMode="stretch"
                  source={
                    newExpense.selectedImage
                      ? { uri: newExpense.selectedImage }
                      : IMAGES.image
                  }
                  style={[styles.cameraImage, { borderRadius: newExpense.selectedImage && 7, }]}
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
        </KeyboardAvoidingView>
        <CustomButton onPress={addExpense} title={"Submit"} marginTop={15} />
      </Modal>
    </SafeAreaView>
  );
};

export default Expense;

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    height: "88%",
    borderRadius: 10,
    paddingVertical: 35,
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black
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
  dropdownButtonStyle: {
    height: heightPercentageToDP(6),
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    marginTop: RFValue(5),
    marginBottom: 6,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 14,
    fontFamily: Medium,
  },
  dropdownMenuStyle: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    fontFamily: Medium,
    color: Colors.black,
  },
  dropdownItemStyle: {
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
  },
  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  cameraImage: {
    height: heightPercentageToDP(6),
    width: heightPercentageToDP(6),

    top: 5,
  },

  expenseText: {
    fontSize: 13,
    fontFamily: Regular,
    marginBottom: 5,
    color: Colors.gray7,
  },
});
