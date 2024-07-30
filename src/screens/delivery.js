import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Colors } from "../constant/colors";
import Header from "../componets/header";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";
import DatePicker from "react-native-date-picker";
import CustomButton from "../componets/button";
import Modal from "react-native-modal";
import Input from "../componets/input";
import { widthPercentageToDP } from "react-native-responsive-screen";
import DateInput from "../componets/dateinput";

const deliveries = [
  {
    id: "1",
    name: "Eduardo Dutra",
    tripId: "#007237AERF",
    locations: [
      "8HF8+78C, Jyamrukkot 33200, Nepal",
      "8GFV+6C, Beni 33200, Nepal",
    ],
    invoiceNo: "-- --",
    invoiceSubmitted: "No",
    tenderConfirmation: IMAGES.eye,
    tenderDownload: IMAGES.download,
    proofOfDelivery: IMAGES.eye,
    lumperFees: "Approve",
    lumperFeesProof: IMAGES.eye,
    route: "En Route",
    title1: "Invoice No.",
    title2: "Invoice Submitted",
    title3: "Tender Confirmation",
    title4: "Proof of Delivery",
    title5: "Lumper Fees",
    title6: "Lumper Fees Proof",
    eye: true,
  },
  {
    id: "2",
    name: "Eduardo Dutra",
    tripId: "#007237AERF",
    locations: [
      "8HF8+78C, Jyamrukkot 33200, Nepal",
      "8GFV+6C, Beni 33200, Nepal",
      "G4VC+HQ7, Bhimphedi 44100, Nepal",
    ],
    invoiceNo: "Aiony Haust",
    invoiceSubmitted: "17/07/2024",
    tenderConfirmation: "20/07/2024",
    route: "Booked",
    title1: "Manger Name",
    title2: "Trip Start Date",
    title3: "Trip End Date",
    eye: false,
  },
];

const Delivery = ({ navigation }) => {
  const options = [
    "Booked",
    "Ready",
    "En Route",
    "On Hold",
    "Delivered",
    "Invoiced",
    "Paid",
    "Cancelled",
  ];
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [date, setDate] = useState(new Date());
  const [newExpense, setNewExpense] = useState({ date1: "", date2: "" });
  const [expenses, setExpenses] = useState([]);
  const [eventDate, setEventDate] = useState([]);
  // const [selectedDateField, setSelectedDateField] = useState("");
  const [formData, setFormData] = useState({
    checkInDate: '',
    checkOutDate: '',


  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const addExpense = () => {
    if (newExpense.selectedImage && newExpense.date1 && newExpense.date2) {
      setExpenses([...expenses, newExpense]);
      setNewExpense({ date1: "" });
      toggleModal();
    } else {
      alert("Please fill in all required fields.");
    }
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleOption = (option) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((item) => item !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const formatDateToDDMMYYYY = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleConfirmDate = (selectedDate) => {
    const formattedDate = formatDateToDDMMYYYY(selectedDate);
    setDate(selectedDate);
    setDatePickerVisible(false);
    setEventDate(formattedDate);
  };

  const renderDelivery = ({ item }) => (
    <View
      style={{
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 30,
        overflow: "hidden",
        marginBottom: item.id === deliveries[deliveries.length - 1].id ? 20 : 0,
      }}
    >
      <View
        style={{
          borderBottomWidth: 1,
          paddingHorizontal: 20,
          borderColor: Colors.border,
          paddingBottom: 10,
          backgroundColor: "#FAFBFE",
          paddingTop: 15,
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Order")}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text
              style={{ fontSize: 15, fontFamily: Medium, color: Colors.black }}
            >
              {item.name}
            </Text>
            <View
              style={{
                height: 34,
                width: 87,
                justifyContent: "center",
                backgroundColor:
                  item.route === "En Route" ? "#FBF2E5" : "#E1E2FE",
                borderRadius: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: Regular,
                  color: item.route === "En Route" ? "#FFA500" : "#0000FF",
                  alignSelf: "center",
                }}
              >
                {item.route}
              </Text>
            </View>
          </View>
          <Text
            style={{
              fontSize: 15,
              fontFamily: Medium,
              color: Colors.primary,
              top: -9,
            }}
          >
            {item.tripId}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <View>
              {item.locations.map((location, index) => (
                <>
                  <View
                    key={index}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      width: 237,
                      marginTop: index === 0 ? 9 : 10,
                    }}
                  >
                    <Image
                      tintColor={
                        index === 0 ? Colors.roundblue : Colors.locationgreen
                      }
                      source={IMAGES.round}
                      style={{ height: 20, width: 20 }}
                    />
                    <Text
                      style={{
                        fontSize: 13,
                        fontFamily: Medium,
                        color: Colors.black,
                        paddingLeft: 10,
                        width: 290,
                      }}
                    >
                      {location}
                    </Text>
                  </View>
                  {index !== item.locations.length - 1 ? (
                    <View>
                      <Image
                        style={{ height: 22, width: 15, left: 2.5, top: 5 }}
                        tintColor={Colors.black}
                        source={IMAGES.arrow}
                      />
                    </View>
                  ) : (
                    ""
                  )}
                </>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </View>
      {item.route == "En Route" ? (
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>{item.title1}</Text>
            <Text style={styles.txt}>{item.invoiceNo}</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>{item.title2}</Text>
            <Text
              style={[
                styles.txt,
                {
                  color:
                    item.invoiceSubmitted === "Yes" ? Colors.green : Colors.red,
                },
              ]}
            >
              {item.invoiceSubmitted}
            </Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>{item.title3}</Text>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 43,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.black}
                source={item.tenderConfirmation}
              />
            </View>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={item.tenderDownload}
              />
            </View>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>{item.title4}</Text>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 55,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.black}
                source={item.proofOfDelivery}
              />
            </View>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={item.tenderDownload}
              />
            </View>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>{item.title5}</Text>
            <View
              style={{
                backgroundColor:
                  item.lumperFees === "Approve" ? "#E5F4E5" : "#E8F6F7",
                padding: 8,
                borderRadius: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: SemiBold,
                  color: item.lumperFees === "Approve" ? "#2AB300" : "#16A3AD",
                }}
              >
                {item.lumperFees}
              </Text>
            </View>
          </View>
          <View style={[styles.view, { borderBottomWidth: 0 }]}>
            <Text style={styles.txt1}>{item.title6}</Text>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                left: 50,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.black}
                source={item.tenderConfirmation}
              />
            </View>
            <View
              style={{
                height: 30,
                width: 30,
                borderWidth: 1,
                borderRadius: 4,
                borderColor: Colors.border,
                justifyContent: "center",
                backgroundColor: Colors.primary,
              }}
            >
              <Image
                style={{ height: 16, width: 16, alignSelf: "center" }}
                tintColor={Colors.white}
                source={item.tenderDownload}
              />
            </View>
          </View>
        </View>
      ) : (
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.view}>
            <Text style={styles.txt1}>Manger Name</Text>
            <Text style={styles.txt}>Aiony Haust</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Trip Start Date</Text>
            <Text style={styles.txt}>17/07/2024</Text>
          </View>
          <View style={styles.view}>
            <Text style={styles.txt1}>Trip End Date</Text>
            <Text style={styles.txt}>20/07/2024</Text>
          </View>
        </View>
      )}
    </View>
  );
  const renderOption = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.option,
        selectedOptions.includes(item) && styles.selectedOption,{marginRight:10,marginBottom:10}
      ]}
      onPress={() => handleOption(item)}
    >
      <Text
        style={[
          styles.optionText,
          selectedOptions.includes(item) && styles.selectedOptionText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Deliveries"}
        endimage={IMAGES.hdate}
        plus={toggleModal}
      />
      <DatePicker
        modal
        open={isDatePickerVisible}
        date={date}
        mode="date"
        onConfirm={(selectedDate) => handleConfirmDate(selectedDate)}
        onCancel={() => setDatePickerVisible(false)}
      />
      {/* <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                selectedOptions.includes(option) && styles.selectedOption,
              ]}
              onPress={() => handleOption(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOptions.includes(option) && styles.selectedOptionText,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView> */}

      <FlatList
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={(item) => item.id}
      />
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginHorizontal: 24,
            }}
          >
            <Text style={styles.modalTitle}>Filter</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
          {/* <View style={styles.priceImageRow}>
          </View> */}
          {/* <View style={styles.dateTimeRow}>
            <View style={styles.dateTimeRow}>
              <TouchableOpacity onPress={() => setDatePickerVisible(true)}>
                <Input
                  title={"Select Date"}
                  placeholder="DD/MM/YYYY"
                  value={newExpense.date1}
                  onChangeText={(txt) =>
                    setNewExpense({ ...newExpense, date1: txt })
                  }
                  height={widthPercentageToDP("11%")}
                  width={widthPercentageToDP("35%")}
                  marginHorizontal={24}
                  onFocus={() => {
                    setDatePickerVisible(true);
                  }}
                />
              </TouchableOpacity>
              <Text style={[styles.modalTitle2, {}]}>To</Text>
              <TouchableOpacity onPress={() => setDatePickerVisible(true)}>
                <Input
                  // iconSource={IMAGES.time}
                  title={"Select Date"}
                  placeholder="DD/MM/YYYY"
                  // value={newExpense.date2}
                  value={newExpense.selectedDateField}
                  onChangeText={(txt) =>
                    setNewExpense({ ...newExpense, document: txt })
                  }
                  height={widthPercentageToDP("11%")}
                  width={widthPercentageToDP("35%")}
                  marginHorizontal={30}
                  onFocus={() => {
                    setDatePickerVisible(true);
                    setNewExpense("date2");
                  }}
                />
              </TouchableOpacity>
            </View>
          </View> */}
          <View style={styles.dateTimeRow}>
            <TouchableOpacity >
              {/* <Input
                // iconSource={IMAGES.date}
                title={'Select Date'}
                placeholder="DD/MM/YYYY"
                value={formData.checkInDate}
                onChangeText={(text) => handleChange('checkInDate', text)}
                validation={'*'}
                width={widthPercentageToDP('32%')}
                marginHorizontal={24}
                onFocus={() => {
                  setDatePickerVisible(true);
                }}
              /> */}
                <DateInput 
                            title="Select Date" 
                            value={formData.checkInDate}
                            onChange={(date) => handleChange('checkInDate', date)}
                            width={133}
                            marginHorizontal={15}
                            // marginBottom={5}
                            // error={errors.checkInDate}
                        />
            </TouchableOpacity>
            <Text style={styles.modalTitle2}>To</Text>
            <TouchableOpacity >
                     <DateInput 

                // iconSource={IMAGES.date}
                title={'Select Date'}
                placeholder="DD/MM/YYYY"
                value={formData.checkInDate}
                onChangeText={(text) => handleChange('checkInDate', text)}
                width={133}
                marginHorizontal={15}
              />
            </TouchableOpacity>
          </View>
          <View style={{marginHorizontal:24,marginTop:24,marginBottom:10}}>
          <Text style={styles.modalTitle}>Filter</Text>
          </View>
          <FlatList
          bounces={false}
            data={options}
            renderItem={renderOption}
            keyExtractor={(item, index) => index.toString()}
            numColumns={3}
            contentContainerStyle={{marginHorizontal:24}}
          />
        </View>
        <CustomButton onPress={toggleModal} title={"Apply"} marginTop={20} />
      </Modal>
      <DatePicker
        modal
        open={isDatePickerVisible}
        date={date}
        mode="date"
        onConfirm={(selectedDate) => handleConfirmDate(selectedDate)}
        onCancel={() => setDatePickerVisible(false)}
      />
    </SafeAreaView>
  );
};

export default Delivery;

const styles = StyleSheet.create({
  txt: {
    fontSize: 13,
    fontFamily: Regular,
    color: Colors.black,
  },
  txt1: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  view: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 10,
  },
  optionsContainer: {
    flexDirection: "row",
    marginTop: 24,
    marginHorizontal: 24,
    justifyContent: "space-between",
    // width: "100%",
    // height: 80,
  },
  option: {
    width: 100,
    height: 40,
    alignItems: "center",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 5,
    backgroundColor: Colors.white,
    paddingTop: 12,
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
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 25,
  },
  modalContent: {
    // marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
  },
  modalTitle2: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop:20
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

  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  cameraImage: {
    height: 50,
    width: 50,
    borderRadius: 7,
    top: 5,
  },
  expenseText: {
    fontSize: 13,
    fontFamily: Regular,
    marginBottom: 5,
    color: Colors.gray7,
  },
  modalAction: {
    padding: 10,
    fontSize: 16,
    color: Colors.primary,
  },
  dateTimeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20
    // marginVertical: 10,
    // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
  },
  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // marginVertical: 10,
    // paddingHorizontal: 24, // Added paddingHorizontal to maintain spacing
  },
});
