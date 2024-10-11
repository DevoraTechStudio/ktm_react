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
  const [adderror, setadderror] = useState("");

  const { item } = route.params;
  console.log('item.stops', item.stops);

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

        setFormData((prevData) => ({ ...prevData, [imageKey]: uri, [mimeTypeKey]: fileType }));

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
  // const handleDocumentSelection = async (imageKey, baseKey) => {
  //   try {
  //     const result = await DocumentPicker.pick({
  //       type: [DocumentPicker.types.allFiles],
  //     });
  //     console.log('result', result);

  //     if (result && result.length > 0) {
  //       const uri = result[0].uri;
  //       const fileType = result[0].type;
  //       console.log("Selected file:", result[0]);

  //       let base64Data = null;
  //       setFormData({ ...formData, [imageKey]: uri });
  //       setModalVisible1(false);
  //       setModalVisible2(false);
  //       setModalVisible3(false);
  //       // Check if the file is an image and convert it to base64
  //       if (fileType.startsWith("image/")) {
  //         // Read the image file and convert it to base64
  //         base64Data = await RNFS.readFile(uri, "base64");
  //         setFormData((prevData) => ({ ...prevData, [baseKey]: base64Data }));
  //         // console.log("Base64 encoded image:", base64Data);
  //         // setBase(base64Data);
  //         // handleExpense(base64Data, result[0].type);
  //         // setSelectedFiles([
  //         //   { uri, type: "image", base64: base64Data },
  //         //   ...selectedFiles,
  //         // ]);
  //       } else {
  //         // For non-image documents, don't convert to base64
  //         setSelectedFiles([{ uri, type: "document" }, ...selectedFiles]);
  //         base64Data = await RNFS.readFile(uri, "base64");
  //         // console.log("Base64 encoded image:", base64Data);
  //         setBase(base64Data);
  //         handleExpense(base64Data, result[0].type);
  //       }
  //     }
  //   } catch (err) {
  //     if (DocumentPicker.isCancel(err)) {
  //       // User canceled the picker
  //     } else {
  //       console.error("Error selecting document:", err);
  //     }
  //   }
  // };
  const validate = () => {
    const newErrors = {};

    if (!selectedItem) {
      setadderror(" Select Delivery Address is required");
    } else if (!formData.price) {
      newErrors.price = "Description is required";
    } else if (!formData.contactName) {
      newErrors.contactName = "Contact Name is required";
    } else if (!formData.contactPhone) {
      newErrors.contactPhone = "Contact Phone is required";
    } else if (!formData.contactEmail) {
      newErrors.contactEmail = "Contact Email is required";
    } else if (!formData.price1) {
      newErrors.price1 = "Description is required";
    } else if (!formData.price2) {
      newErrors.price2 = "Description is required";
    } else if (!formData.selectedImage) {
      newErrors.selectedImage = "Trailer Open Photo is required";
    } else if (!formData.selectedImage2) {
      newErrors.selectedImage2 = "Bill of Lading or Photo is required";
    } else if (!formData.selectedImage3) {
      newErrors.selectedImage3 = "Lumper Fee Photo is required";
    } else if (!formData.appointmentTime) {
      newErrors.appointmentTime = "Appointment Time is required";
    } else if (!formData.checkInDate) {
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
  // const handleSubmit = () => {
  //   const validationErrors = validate();
  //   // console.log("........................");
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //     return;
  //   }
  //   navigation.navigate("Expense");
  // };
  const handleSubmit = () => {
    const validationErrors = validate();
    console.log("Validation Errors:", validationErrors); // Debugging line
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    HandlePod();
    // navigation.navigate("Expense");
  };
  const HandlePod = async () => {
    setLoding(true);
    const DriverData = await getData("DriverData");
    console.log("11111");
    const requestData = {
      driverid: DriverData._id,
      token: DriverData.verifytoken,
      tripid: item._id,
      deliveryaddressid: id,
      appointmenttime: formData.appointmentTime,
      chekindate: formData.checkInDate,
      checkintime: formData.checkInTime,
      checkoutdate: formData.checkOutDate,
      checkouttime: formData.checkOutTime,
      contactname: formData.contactName,
      conatctphone: formData.contactPhone,
      contactemail: formData.contactEmail,
      traileropenphoto: `data:${formData.mimeType};base64,${formData.base}`,
      traileropenphotodes: formData.price,
      lumperfeephoto: `data:${formData.mimeType2};base64,${formData.base2}`,
      lumperfeedes: formData.price2,
      billandingphoto: `data:${formData.mimeType3};base64,${formData.base3}`,
      billandingdes: formData.price1,
    };
    console.log('requestData', requestData);

    try {
      // setLoding(false);
      const res = await api.proofofdelivery(requestData);
      // console.log("@@@@@@@@@@@@", requestData);
      // console.log("@@@@@@@@@@@@", res.data);
      if (res.data.success) {
        navigation.navigate("Expense", { tripid: item._id });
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
    setadderror('')
    // Set selected item and log the selected address
    setSelectedItem(selectedStop);
    console.log("Selected Address: ", selectedStop._id);
    setId(selectedStop._id)
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header back title={"Proof Of Delivery (Point 1)"} />
      <ScrollView bounces={false} contentContainerStyle={styles.scrollView} showsVerticalScrollIndicator={false}>
        {loading && <Loader />}
        <View style={styles.formContainer}>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.title}>
              Delivery Address
              <Text style={{ color: Colors.red }}>*</Text>
            </Text>
            <FlatList data={item.stops.filter(stop => stop.stoptype !== 'pickup')} contentContainerStyle={{ marginBottom: 10 }}
              renderItem={({ item }) => {
                const isSelected = selectedItem?.stopadress === item.stopadress;
                return (
                  <TouchableOpacity
                    onPress={() => handleSelect(item)}
                    style={{
                      borderWidth: 1,
                      borderColor: isSelected ? Colors.primary : Colors.gray1,
                      borderRadius: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 10,
                      marginVertical: RFValue(5),
                      backgroundColor: isSelected ? '#E6EFF7' : '#FAFBFE', // Change background color if selected
                    }}>
                    <Text style={{
                      fontSize: 13,
                      color: Colors.black,
                      fontFamily: Regular,
                    }}>
                      {item.stopadress}
                    </Text>
                  </TouchableOpacity>
                );
              }}
              ListFooterComponent={() => {
                return (
                  <>
                    {adderror && <Text style={styles.error}>{adderror}</Text>}
                  </>
                )
              }}
            />
          </View>
          {/* <Input
            title={"Delivery Address"}
            placeholder="Enter Delivery Address"
            value={formData.address}
            onChangeText={(text) => handleChange("address", text)}
            validation={"*"}
            marginHorizontal={24}
            error={errors.address}
            iconSource={IMAGES.location2}
          /> */}
          <Input
            title={"Contact Name"}
            placeholder="Enter Contact Name"
            value={formData.contactName}
            onChangeText={(text) => handleChange("contactName", text)}
            validation={"*"}
            marginHorizontal={24}
            error={errors.contactName}
            iconSource={IMAGES.person}
          />
          <Input
            title={"Conatct Phone"}
            placeholder="Enter Conatct Phone"
            value={formData.contactPhone}
            onChangeText={(text) => handleChange("contactPhone", text)}
            validation={"*"}
            marginHorizontal={24}
            error={errors.contactPhone}
            iconSource={IMAGES.call2}
          />
          <Input
            title={"Contact Email"}
            placeholder="Enter Contact Email"
            value={formData.contactEmail}
            onChangeText={(text) => handleChange("contactEmail", text)}
            validation={"*"}
            marginHorizontal={24}
            error={errors.contactEmail}
            iconSource={IMAGES.email}
          />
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
            {/* <TouchableOpacity onPress={() => openGallery("selectedImage")}> */}
            {/* <TouchableOpacity onPress={toggleModal1}>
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
            </TouchableOpacity> */}
            <TouchableOpacity onPress={() => openGallery("selectedImage", "base", 'mimeType')}>
              <Image
                source={
                  formData.selectedImage
                    ? { uri: formData.selectedImage }
                    : IMAGES.image
                }
                style={[
                  styles.cameraImage,
                  {
                    borderColor: errors.selectedImage ? Colors.red : Colors.gray1,
                    borderWidth: 1,
                  },
                ]}
              />
              {/* Display document icon if not an image */}
              {formData.selectedImage && !formData.selectedImage.startsWith('file:///') && (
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
            <TouchableOpacity onPress={() => openGallery("selectedImage2", "base2", 'mimeType2')}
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
                    borderColor: errors.selectedImage2 ? Colors.red : Colors.gray1,
                    borderWidth: 1,
                  },
                ]}
              />
              {/* Display document icon if not an image */}
              {formData.selectedImage2 && !formData.selectedImage2.startsWith('file:///') && (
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
              iconSource={IMAGES.person}
            />
            {/* <TouchableOpacity onPress={() => openGallery("selectedImage3")}> */}
            {/* <TouchableOpacity onPress={toggleModal3}>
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
            </TouchableOpacity> */}
            <TouchableOpacity onPress={() => openGallery("selectedImage3", "base3", 'mimeType3')}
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
                    borderColor: errors.selectedImage3 ? Colors.red : Colors.gray1,
                    borderWidth: 1,
                  },
                ]}
              />
              {/* Display document icon if not an image */}
              {formData.selectedImage3 && !formData.selectedImage3.startsWith('file:///') && (
                <Image
                  source={IMAGES.doc} // Use a document icon here
                  style={{ height: 40, width: 40 }} // Add styles for the document icon
                />
              )}
            </TouchableOpacity>
          </View>
          <Input
            title={"Appointment Time"}
            placeholder="Enter Appointment Time"
            value={formData.appointmentTime}
            onChangeText={(text) => handleChange("appointmentTime", text)}
            validation={"*"}
            marginHorizontal={24}
            error={errors.appointmentTime}
            iconSource={IMAGES.time}
          />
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
          <View style={{ marginTop: 30 }}>
            <CustomButton
              // onPress={HandlePod}
              onPress={handleSubmit}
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
              <TouchableOpacity style={styles.closeButton} onPress={toggleModal1}>
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => handleDocumentSelection("selectedImage", "base", 'mimeType')}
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
              <TouchableOpacity style={styles.row} onPress={() => openGallery('selectedImage', 'base', 'mimeType')}>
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
              <TouchableOpacity style={styles.closeButton} onPress={toggleModal2}>
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => handleDocumentSelection("selectedImage2", "base2", 'mimeType2')}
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
              <TouchableOpacity style={styles.row} onPress={() => openGallery("selectedImage2", "base2", 'mimeType2')}>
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
              <TouchableOpacity style={styles.closeButton} onPress={toggleModal3}>
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalDivider}>
              <View style={styles.modalContent2}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => handleDocumentSelection("selectedImage3", "base3", 'mimeType3')}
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
              <TouchableOpacity style={styles.row} onPress={() => openGallery("selectedImage3", "base3", 'mimeType3')}>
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
});

export default ProofDelivery;
