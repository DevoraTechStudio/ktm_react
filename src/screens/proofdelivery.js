import React, { useState } from "react";
import {
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
  Alert,
  FlatList,
  TextInput,
} from "react-native";
import {
  heightPercentageToDP,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Header from "../componets/header";
import CustomButton from "../componets/button";
import Input from "../componets/input";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { launchImageLibrary } from "react-native-image-picker";
import DateInput from "../componets/dateinput";
import Time from "../componets/time";
import api from "../api/apiCall";
import { getData } from "../utils/storeData";
import axios from "axios";
import apiConstant from "../api/apiConstant";
import Loader from "../componets/loder";
import Modal from "react-native-modal";
import { Medium, Regular, SemiBold } from "../constant/styles";
import DocumentPicker from "react-native-document-picker";
import RNFS from "react-native-fs";
import { RFValue } from "react-native-responsive-fontsize";
import SelectDropdown from "react-native-select-dropdown";
import CheckBox from "react-native-check-box";

const ProofDelivery = ({ navigation, route }) => {
  const [formData, setFormData] = useState({
    name: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    appointmentTime: "",
    checkInDate: "",
    checkInTime: "",
    checkOutDate: "",
    checkOutTime: "",
    price: "",
    price1: "",
    price2: "",
    notes: "",
    selectedImage: null,
    selectedImage2: null,
    selectedImage3: null,
    base: null,
    base2: null,
    base3: null,
    selectedImageType: null,
    mimeType: null,
    mimeType2: null,
    mimeType3: null,
    reason: "",
  });
  const [errors, setErrors] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [base, setBase] = useState("");
  const [loading, setLoding] = useState(false);
  console.log("base", formData.checkInTime);
  const [isModalVisible1, setModalVisible1] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);
  const [isModalVisible3, setModalVisible3] = useState(false);
  const [stopaddress, setstopaddress] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [id, setId] = useState(null);
  const [stopType, setstopType] = useState("");
  const [adderror, setadderror] = useState("");
  const [isSealed, setIsSealed] = useState(false);
  const [isPadlocked, setIsPadlocked] = useState(false);
  const [temperature, setTemperature] = useState("");
  const [cancel, setCancel] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);

  const { item } = route.params;
  const handleSealedChange = () => {
    setIsSealed(!isSealed);

    // Clear error if at least one checkbox is selected
    // if (!isSealed || isPadlocked) {
    //   setErrors({ ...errors, checkboxes: "" });
    // }
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const handlePadlockedChange = () => {
    setIsPadlocked(!isPadlocked);

    // Clear error if at least one checkbox is selected
    // if (isSealed || !isPadlocked) {
    //   setErrors({ ...errors, checkboxes: "" });
    // }
  };
  const handleTemperatureChange = (text) => {
    setTemperature(text);
    // if (text) {
    //   setErrors({ ...errors, temperature: "" });
    // }
  };

  const toggleModal1 = () => {
    setModalVisible1(!isModalVisible1);
  };
  const toggleModal2 = () => {
    setModalVisible2(!isModalVisible2);
  };
  const toggleModal3 = () => {
    setModalVisible3(!isModalVisible3);
  };
  const handleChange = (name, value) => {
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    // setSelectedDate((prevData) => ({ ...prevData, [name]: value }));
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };
  const openGallery = (imageKey, baseKey, mimeTypeKey) => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      includeBase64: true,
    };

    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const { uri, base64, type } = response.assets[0];
        setFormData((prevData) => ({
          ...prevData,
          [imageKey]: uri,
          [baseKey]: base64,
          [mimeTypeKey]: type,
        }));
        setModalVisible1(false);
        setModalVisible2(false);
        setModalVisible3(false);
        // setFormData({ ...formData, [imageKey]: response.assets[0].uri });
        setErrors({ ...errors, [imageKey]: "" });
        const base64String = response.assets[0].base64;
        // console.log('base64String',base64String);
        // setBase(base64String);
        // setFormData((prevData) => ({ ...prevData, [baseKey]: base64String }));
      }
    });
  };
  const handleDocumentSelection = async (imageKey, baseKey, mimeTypeKey) => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      if (result && result.length > 0) {
        const uri = result[0].uri;
        const fileType = result[0].type;
        const isImage = fileType.startsWith("image/");

        setFormData((prevData) => ({
          ...prevData,
          [imageKey]: uri,
          [mimeTypeKey]: fileType,
        }));

        if (isImage) {
          const base64Data = await RNFS.readFile(uri, "base64");
          setFormData((prevData) => ({ ...prevData, [baseKey]: base64Data }));
        } else {
          const base64Data = await RNFS.readFile(uri, "base64");
          setFormData((prevData) => ({ ...prevData, [baseKey]: base64Data }));
          // setFormData((prevData) => ({ ...prevData, [baseKey]: uri }));
        }

        // const fileType = result[0].type;
        // const isImage = fileType.startsWith("image/");

        // setFormData({ ...formData, [imageKey]: uri }); // Store URI

        // if (isImage) {
        //   // Convert image to base64
        //   const base64Data = await RNFS.readFile(uri, "base64");
        //   setFormData((prevData) => ({ ...prevData, [baseKey]: base64Data }));
        // } else {
        //   // Non-image file (e.g., PDF), just store the URI
        //   setFormData((prevData) => ({ ...prevData, [baseKey]: uri }));
        // }

        // Hide the modal after selection
        setModalVisible1(false);
        setModalVisible2(false);
        setModalVisible3(false);
      }
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        // console.error("Error selecting document:", err);
      }
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!selectedItem) {
      setadderror(" Select Delivery Address is required");
    }
    //  else if (!formData.price) {
    //   newErrors.price = "Description is required";
    // }
    // else if (!formData.contactName) {
    //   newErrors.contactName = "Contact Name is required";
    // } else if (!formData.contactPhone) {
    //   newErrors.contactPhone = "Contact Phone is required";
    // } else if (!formData.contactEmail) {
    //   newErrors.contactEmail = "Contact Email is required";
    // }
    // else if (!formData.price1) {
    //   newErrors.price1 = "Description is required";
    // }
    else if (!formData.price2) {
      newErrors.price2 = "Description is required";
    } else if (!formData.selectedImage) {
      newErrors.selectedImage = "Trailer Open Photo is required";
    } else if (!formData.selectedImage2) {
      newErrors.selectedImage2 = "Bill of Lading or Photo is required";
    } else if (!formData.selectedImage3) {
      newErrors.selectedImage3 = "Lumper Fee Photo is required";
    }
    // else if (!formData.appointmentTime) {
    //   newErrors.appointmentTime = "Appointment Time is required";
    // }
    else if (!formData.checkInDate) {
      // console.log(">>>>>>>>>>",formData.checkInDate);
      newErrors.checkInDate = "Check In Date is required";
    } else if (!formData.checkInTime) {
      newErrors.checkInTime = "Check In Time is required";
    } else if (!formData.checkOutDate) {
      newErrors.checkOutDate = "Check Out Date is required";
    } else if (!formData.checkOutTime) {
      newErrors.checkOutTime = "Check Out Time is required";
    }
    return newErrors;
  };
  const validateStop = () => {
    const newErrors = {};

    if (!formData.reason) {
      newErrors.reason = "Reason is required";
    }

    return newErrors;
  };

  const handleSubmitStop = () => {
    const validationErrors = validateStop();
    console.log("Validation Errors:", validationErrors); // Debugging line
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    } else {
      CancelStopApi();
    }
    // navigation.navigate("Expense");
  };
  const handleSubmit = () => {
    const validationErrors = validate();
    console.log("Validation Errors:", validationErrors); // Debugging line
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    } else {
      HandlePod();
    }
    // navigation.navigate("Expense");
  };
  const HandlePod = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const typee = isSealed ? "sealed" : isPadlocked ? "padlocked" : "";
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: item._id,
      deliveryaddressid: id,
      // appointmenttime: formData.appointmentTime,
      chekindate: formData.checkInDate,
      checkintime: formData.checkInTime,
      checkoutdate: formData.checkOutDate,
      checkouttime: formData.checkOutTime,
      // contactname: formData.contactName,
      // conatctphone: formData.contactPhone,
      // contactemail: formData.contactEmail,
      traileropenphoto: `data:${formData.mimeType};base64,${formData.base}`,
      traileropenphotodes: formData.price,
      lumperfeephoto: `data:${formData.mimeType2};base64,${formData.base2}`,
      lumperfeedes: formData.price2,
      billandingphoto: `data:${formData.mimeType3};base64,${formData.base3}`,
      billandingdes: formData.price1,
      tripstarttemperature: temperature,
      type: typee,
    };
    console.log("requestData", requestData);

    try {
      // setLoding(false);
      const res = await api.proofofdelivery(requestData);
      // console.log("@@@@@@@@@@@@", requestData);
      console.log("@@@@@@@@@@@@", res.data);
      if (res.data.success) {
        navigation.navigate("Home");
        setLoding(false);
        // navigation.navigate("Expense", { tripid: item._id });
      } else {
        setLoding(false);
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      setLoding(false);
    }
  };
  const handleSelect = (selectedStop) => {
    setadderror("");
    setCancel(false),
      // Set selected item and log the selected address
      setSelectedItem(selectedStop);
    console.log("Selected Address: ", selectedStop.stoptype);
    setId(selectedStop._id);
    setstopType(selectedStop.stoptype);
  };
  const CancelStopApi = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: item._id,
      deliveryaddressid: id,
      canclereason: formData.reason,

    };
    console.log("requestData", requestData);

    try {
      const res = await api.cancelstop(requestData);
      console.log("@@@@@@@@@@@@", res.data);
      if (res.data.success) {
        navigation.navigate("Home");
        setLoding(false);
      } else {
        setLoding(false);
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("error", err);
      setLoding(false);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Complete Stop"} />
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {loading && <Loader />}
        <View style={styles.formContainer}>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.title}>
              Select Delivery Address
              <Text style={{ color: Colors.red }}>*</Text>
            </Text>
            {/* {console.log(item.stops, '=-=')
            } */}
            <SelectDropdown
              // data={item.stops.filter((stop) => stop.status == 0)}
              data={item.stops.filter((stop) => stop.status == 0 && stop.cancle != 1)}

              // data={item.stops}
              onSelect={handleSelect}
              renderButton={(item, isOpened) => (
                <View style={styles.dropdownButtonStyle}>
                  <Text
                    style={[
                      styles.dropdownButtonTxtStyle,
                      {
                        color: selectedItem?.stopadress
                          ? Colors.black
                          : Colors.gray7,
                      },
                    ]}
                  >
                    {selectedItem?.stopadress
                      ? selectedItem?.stopadress
                      : "Select"}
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
                  <Text
                    style={[
                      styles.dropdownItemTxtStyle,
                      { color: Colors.primary },
                    ]}
                  >
                    {item.stoptype} :{" "}
                  </Text>
                  <Text style={[styles.dropdownItemTxtStyle, { width: "80%" }]}>
                    {item.stopadress}
                  </Text>
                </View>
              )}
              showsVerticalScrollIndicator={false}
              dropdownStyle={styles.dropdownMenuStyle}
            />
            {adderror && <Text style={styles.error}>{adderror}</Text>}
          </View>
          <Modal
            onBackdropPress={() => { setCancel(false), toggleModal() }}
            onBackButtonPress={() => { setCancel(false), toggleModal() }}
            animationIn={"zoomIn"}
            animationOut={"zoomOut"}
            isVisible={isModalVisible}
            backdropOpacity={0.6}
            style={{}}
          >
            <View
              style={{
                backgroundColor: Colors.white,
                borderRadius: 10,
                // marginHorizontal: 24,
                position: "absolute",
                alignSelf: "center",
                flex: 1,
                width: "90%",
              }}
            >
              <View style={styles.modalContent}>
                {/* <Image source={IMAGES.logout1} style={styles.modalImage} /> */}
                <Text style={styles.modalTitle}>

                  Are you sure you want to
                  Cancel stop {'\n'} <Text style={[styles.modalTitle, { color: Colors.primary, fontFamily: Regular }]}>{selectedItem?.stopadress} ?</Text>
                </Text>

                <View style={styles.modalActions}>
                  <TouchableOpacity style={styles.button} onPress={() => { setCancel(false), toggleModal() }}>
                    <Text style={styles.buttonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.confirmButton]}
                    onPress={() => { setCancel(true), toggleModal() }}
                  >
                    <Text style={[styles.buttonText, styles.confirmButtonText]}>
                      Yes
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          {selectedItem &&
            <>
              <TouchableOpacity
                onPress={() => {
                  console.log('===='),
                    toggleModal();

                }
                }
                style={{
                  backgroundColor: Colors.redp,
                  height: 40,
                  borderRadius: 8,
                  marginHorizontal: 24,
                  justifyContent: "center",
                  alignSelf: "flex-end",
                  paddingHorizontal: 20,
                }}
              >
                <Text style={{ color: Colors.red, fontFamily: Medium }}>Cancel Stop</Text>
              </TouchableOpacity>

              {cancel && <Input
                // width={wp("100%")}
                value={formData.reason}
                onChangeText={(txt) => handleChange("reason", txt)}
                validation={"*"}
                title={"Reason"}
                placeholder="Enter Reasone"
                marginHorizontal={24}
                error={errors.reason}
                // iconSource={IMAGES.person}
                // keyboardType={"number-pad"}
                multiline={true}
                height={heightPercentageToDP(10)}
                textAlignVertical={'top'}

              />}
            </>
          }


          {!cancel &&
            <>
              {stopType == "pickup" && (
                <View style={{ marginHorizontal: 24 }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: Colors.black,
                      fontFamily: Medium,
                      marginTop: 5,
                    }}
                  >
                    Shipment Temperature
                  </Text>
                  <View
                    style={{
                      backgroundColor: Colors.bluegray,
                      backgroundColor: "#E6EFF7",
                      borderRadius: 7,
                      marginTop: RFValue(5),
                    }}
                  >
                    <View
                      style={{
                        paddingVertical: Platform.OS == "ios" && RFValue(10),
                        borderWidth: 1,
                        borderColor: Colors.gray1,
                        borderRadius: 7,
                        backgroundColor: "#FAFBFE",
                        paddingHorizontal: 12,
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Image
                        source={IMAGES.temp}
                        style={{ height: 20, width: 20 }}
                      />
                      <TextInput
                        keyboardType="number-pad"
                        placeholderTextColor={"#68778A"}
                        style={{
                          fontFamily: Medium,
                          color: Colors.bluegray,
                          fontSize: 14,
                          left: 5,
                          paddingRight: 20,
                          width: "85%",
                        }}
                        placeholder="Enter Temperature"
                        value={temperature}
                        onChangeText={handleTemperatureChange}
                      />
                      <View
                        style={{
                          backgroundColor: "#E8EAEF",
                          paddingVertical: 6,
                          borderRadius: 5,
                          paddingHorizontal: 8,
                        }}
                      >
                        <Text style={{ color: Colors.black }}>°F</Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ marginTop: 10 }}>
                   
                    <View style={styles.checkboxContainer}>
                      <CheckBox
                        style={styles.checkbox}
                        onClick={handleSealedChange}
                        isChecked={isSealed}
                        rightText={"Sealed"}
                        rightTextStyle={styles.checkboxText}
                        checkedCheckBoxColor={Colors.primary}
                        uncheckedCheckBoxColor={Colors.primary}
                      />
                    </View>
                    <View style={styles.checkboxContainer}>
                      <CheckBox
                        style={styles.checkbox}
                        onClick={handlePadlockedChange}
                        isChecked={isPadlocked}
                        rightText={"Padlocked"}
                        rightTextStyle={styles.checkboxText}
                        checkedCheckBoxColor={Colors.primary}
                        uncheckedCheckBoxColor={Colors.primary}
                      />
                    </View>
                    {errors.checkboxes ? (
                      <Text style={styles.errorText}>{errors.checkboxes}</Text>
                    ) : null}
                  </View>
                </View>
              )}
              <View style={styles.priceImageRow}>
                <Input
                  width={wp("70%")}
                  value={formData.price}
                  onChangeText={(txt) => handleChange("price", txt)}
                  validation={"*"}
                  title={"Upload Trailer Open Photo"}
                  placeholder="Description"
                  marginHorizontal={24}
                  error={errors.price}
                />

                <TouchableOpacity
                  onPress={() => openGallery("selectedImage", "base", "mimeType")}
                >
                  <Image
                    source={
                      formData.selectedImage
                        ? { uri: formData.selectedImage }
                        : IMAGES.image
                    }
                    style={[
                      styles.cameraImage,
                      {
                        borderColor: errors.selectedImage
                          ? Colors.red
                          : Colors.gray1,
                        borderWidth: 1,
                      },
                    ]}
                  />
                  {/* Display document icon if not an image */}
                  {formData.selectedImage &&
                    !formData.selectedImage.startsWith("file:///") && (
                      <Image
                        source={IMAGES.doc} // Use a document icon here
                        style={{ height: 40, width: 40 }} // Add styles for the document icon
                      />
                    )}
                </TouchableOpacity>
              </View>
              <View style={styles.priceImageRow}>
                <Input
                  width={wp("70%")}
                  value={formData.price1}
                  onChangeText={(txt) => handleChange("price1", txt)}
                  validation={"*"}
                  title={"Bill of Lading or Photo Upload"}
                  placeholder="Description"
                  marginHorizontal={24}
                  error={errors.price1}
                />
                {/* <TouchableOpacity onPress={() => openGallery("selectedImage2")}> */}
                {/* <TouchableOpacity onPress={toggleModal2}>
              <Image
                source={
                  formData.selectedImage2
                    ? { uri: formData.selectedImage2 }
                    : IMAGES.image
                }
                style={[
                  styles.cameraImage,
                  {
                    borderColor: errors.selectedImage2
                      ? Colors.red
                      : Colors.gray1,
                    borderWidth: 1,
                  },
                ]}
              />
            </TouchableOpacity> */}
                <TouchableOpacity
                  onPress={() =>
                    openGallery("selectedImage2", "base2", "mimeType2")
                  }
                >
                  <Image
                    source={
                      formData.selectedImage2
                        ? { uri: formData.selectedImage2 }
                        : IMAGES.image
                    }
                    style={[
                      styles.cameraImage,
                      {
                        borderColor: errors.selectedImage2
                          ? Colors.red
                          : Colors.gray1,
                        borderWidth: 1,
                      },
                    ]}
                  />
                  {/* Display document icon if not an image */}
                  {formData.selectedImage2 &&
                    !formData.selectedImage2.startsWith("file:///") && (
                      <Image
                        source={IMAGES.doc} // Use a document icon here
                        style={{ height: 40, width: 40 }} // Add styles for the document icon
                      />
                    )}
                </TouchableOpacity>
              </View>
              <View style={styles.priceImageRow}>
                <Input
                  width={wp("70%")}
                  value={formData.price2}
                  onChangeText={(txt) => handleChange("price2", txt)}
                  validation={"*"}
                  title={"Lumper Fee"}
                  placeholder="Enter Lumper Fee"
                  marginHorizontal={24}
                  error={errors.price2}
                  // iconSource={IMAGES.person}
                  keyboardType={"number-pad"}
                />

                <TouchableOpacity
                  onPress={() =>
                    openGallery("selectedImage3", "base3", "mimeType3")
                  }
                >
                  <Image
                    source={
                      formData.selectedImage3
                        ? { uri: formData.selectedImage3 }
                        : IMAGES.image
                    }
                    style={[
                      styles.cameraImage,
                      {
                        borderColor: errors.selectedImage3
                          ? Colors.red
                          : Colors.gray1,
                        borderWidth: 1,
                      },
                    ]}
                  />
                  {/* Display document icon if not an image */}
                  {formData.selectedImage3 &&
                    !formData.selectedImage3.startsWith("file:///") && (
                      <Image
                        source={IMAGES.doc} // Use a document icon here
                        style={{ height: 40, width: 40 }} // Add styles for the document icon
                      />
                    )}
                </TouchableOpacity>
              </View>

              <View style={styles.dateTimeRow}>
                <DateInput
                  title="Check In Date"
                  validation="*"
                  iconSource={IMAGES.date}
                  value={formData.checkInDate}
                  onChange={(date) => handleChange("checkInDate", date)}
                  error={errors.checkInDate}
                />

                <Time
                  title={"Check In Time"}
                  validation={"*"}
                  iconSource={IMAGES.time}
                  width={150}
                  value={formData.checkInTime}
                  onChange={(text) => handleChange("checkInTime", text)}
                  error={errors.checkInTime}
                />
              </View>
              <View style={[styles.dateTimeRow, { marginTop: 18 }]}>
                <DateInput
                  title="Check Out Date"
                  validation={"*"}
                  iconSource={IMAGES.date}
                  value={formData.checkOutDate}
                  onChange={(date) => handleChange("checkOutDate", date)}
                  error={errors.checkOutDate}
                />
                <Time
                  title={"Check Out Time"}
                  validation={"*"}
                  iconSource={IMAGES.time}
                  width={150}
                  value={formData.checkOutTime}
                  onChange={(text) => handleChange("checkOutTime", text)}
                  error={errors.checkOutTime}
                />
              </View>

            </>
          }
          <View style={{ marginTop: 30 }}>
            <CustomButton
              // onPress={HandlePod}
              onPress={() => {
                if (cancel) {

                  handleSubmitStop()
                } else {
                  handleSubmit()
                }
              }
              }
              title={"Submit"}
              marginHorizontal={24}
            />
          </View>
        </View>
        <Modal
          isVisible={isModalVisible1}
          onBackdropPress={toggleModal1}
          style={styles.modal}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>More Option</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={toggleModal1}
              >
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() =>
                    handleDocumentSelection("selectedImage", "base", "mimeType")
                  }
                >
                  <Image
                    style={styles.icon}
                    tintColor={Colors.primary}
                    source={IMAGES.document}
                  />
                  <Text style={styles.modalAction2}>Document</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.modalContent2}>
              <TouchableOpacity
                style={styles.row}
                onPress={() => openGallery("selectedImage", "base", "mimeType")}
              >
                <Image style={styles.icon} source={IMAGES.gallary} />
                <Text style={styles.modalAction2}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Modal
          isVisible={isModalVisible2}
          onBackdropPress={toggleModal2}
          style={styles.modal}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>More Option</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={toggleModal2}
              >
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() =>
                    handleDocumentSelection(
                      "selectedImage2",
                      "base2",
                      "mimeType2"
                    )
                  }
                >
                  <Image
                    style={styles.icon}
                    tintColor={Colors.primary}
                    source={IMAGES.document}
                  />
                  <Text style={styles.modalAction2}>Document</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.modalContent2}>
              <TouchableOpacity
                style={styles.row}
                onPress={() =>
                  openGallery("selectedImage2", "base2", "mimeType2")
                }
              >
                <Image style={styles.icon} source={IMAGES.gallary} />
                <Text style={styles.modalAction2}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Modal
          isVisible={isModalVisible3}
          onBackdropPress={toggleModal3}
          style={styles.modal}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>More Option</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={toggleModal3}
              >
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() =>
                    handleDocumentSelection(
                      "selectedImage3",
                      "base3",
                      "mimeType3"
                    )
                  }
                >
                  <Image
                    style={styles.icon}
                    tintColor={Colors.primary}
                    source={IMAGES.document}
                  />
                  <Text style={styles.modalAction2}>Document</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.modalContent2}>
              <TouchableOpacity
                style={styles.row}
                onPress={() =>
                  openGallery("selectedImage3", "base3", "mimeType3")
                }
              >
                <Image style={styles.icon} source={IMAGES.gallary} />
                <Text style={styles.modalAction2}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 20,
  },
  formContainer: {
    paddingHorizontal: 0, // Adjusted padding to 0 for full screen marginHorizontal effect
    width: wp("100%"),
  },
  dateTimeRow: {
    flexDirection: "row",
  },
  priceImageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cameraImage: {
    height: heightPercentageToDP(6),
    width: heightPercentageToDP(6),
    borderRadius: 7,
    right: 24,
    top: 5,
  },
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 35,
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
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
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -8,
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
  modalDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalContent2: {
    marginLeft: "35%",
  },
  modalAction2: {
    fontSize: 13,
    color: Colors.black,
    fontFamily: Regular,
    paddingLeft: 10,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  icon: {
    height: 22,
    width: 22,
    marginTop: 10,
  },
  title: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: RFValue(3),
  },
  error: {
    color: Colors.red,
    fontSize: RFValue(10),
    fontFamily: Regular,
    marginTop: RFValue(1),
  },
  dropdownButtonStyle: {
    // height: heightPercentageToDP(6),
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    marginTop: RFValue(5),
    marginBottom: 6,
    padding: 10,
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
    // justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: Colors.gray1,
  },
  dropdownItemTxtStyle: {
    // flex: 1,
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    textAlign: "left",
  },
  checkboxContainer: {
    flexDirection: "row",
  },
  checkbox: {
    flex: 1,
    padding: 10,
  },
  checkboxText: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: Regular,
  },
  modalContent: {
    backgroundColor: Colors.white,
    // padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 15,
    paddingVertical: 15,
    paddingHorizontal: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 10,
    textAlign: "center",
    marginTop: 10,
  },
  modalMessage: {
    fontSize: 14,
    color: Colors.textGray,
    textAlign: "center",
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%", marginTop: 15
  },
  button: {
    paddingVertical: 10,
    // paddingHorizontal: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginHorizontal: 10,
    width: "45%",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Medium,
  },
  confirmButton: {
    backgroundColor: Colors.redp,
    borderColor: Colors.red,
  },
  confirmButtonText: {
    color: Colors.red,
  },
});

export default ProofDelivery;
