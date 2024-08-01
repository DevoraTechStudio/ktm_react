import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import React, { useCallback, useState } from "react";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold, title } from "../constant/styles";
import { IMAGES } from "../constant/images";
import Modal from "react-native-modal";
import Input from "../componets/input";
import {
  heightPercentageToDP,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import CustomButton from "../componets/button";
import { RFValue } from "react-native-responsive-fontsize";
import { launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";

const Documents = () => {
  const options = ["Trip Documents", "Expenses"];
  const [selectedOption, setSelectedOption] = useState("Trip Documents");
  const [isModalVisible1, setModalVisible1] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);
  const [selectedImage, setSelectedImage] = useState([]);
  const [selectedImages, setSelectedImages] = useState({
    trip: [],
    proof: [],
    lumper: [],
    extra: [],
    expenses: [],
  });
  const [selectedImage1, setSelectedImage1] = useState([]);
  const [selectedImage2, setSelectedImage2] = useState([]);
  const [selectedImage3, setSelectedImage3] = useState([]);
  const [selectedImage4, setSelectedImage4] = useState([]);
  const [imageshow, setImageShow] = useState("");
  const [imageshow1, setImageShow1] = useState("");
  const [items, setItems] = useState([]);
  const [indexToDelete, setIndexToDelete] = useState(null);

  const handleDelete = () => {
    if (indexToDelete !== null) {
      // console.log("??????????",itemIndex);
      setItems((prevItems) =>
        prevItems.filter((_, itemIndex) => itemIndex !== indexToDelete)
      );
      setIndexToDelete();
      toggleModal();
    }
  };

  const handleOption = (option) => {
    setSelectedOption(option);
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const toggleModal2 = () => {
    setModalVisible2(!isModalVisible2);
  };
  const openGallery = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const abc = response.assets[0].uri;
        setSelectedImage([abc, ...selectedImage]);
      }
    });
  };
  // const openGallery1 = () => {
  //   const options = {
  //     title: "Image Picker",
  //     mediaType: "photo",
  //     quality: 0.5,
  //   };
  //   launchImageLibrary(options, (response) => {
  //     if (!response.didCancel && response.assets) {
  //       const abc = response.assets[0].uri;
  //       setSelectedImage1([abc, ...selectedImage1]);
  //     }
  //   });
  // };
  // const openGallery2 = () => {
  //   const options = {
  //     title: "Image Picker",
  //     mediaType: "photo",
  //     quality: 0.5,
  //   };
  //   launchImageLibrary(options, (response) => {
  //     if (!response.didCancel && response.assets) {
  //       const abc = response.assets[0].uri;
  //       setSelectedImage2([abc, ...selectedImage2]);
  //     }
  //   });
  // };
  // const openGallery3 = () => {
  //   const options = {
  //     title: "Image Picker",
  //     mediaType: "photo",
  //     quality: 0.5,
  //     selectionLimit: 0,
  //   };
  //   launchImageLibrary(options, (response) => {
  //     if (!response.didCancel && response.assets) {
  //       const uris = response.assets.map((asset) => asset.uri);
  //       setSelectedImage3([...selectedImage3, ...uris]);
  //     }
  //   });
  // };
  // const openGallery4 = () => {
  //   const options = {
  //     title: "Image Picker",
  //     mediaType: "photo",
  //     quality: 0.5,
  //   };
  //   launchImageLibrary(options, (response) => {
  //     if (!response.didCancel && response.assets) {
  //       const abc = response.assets[0].uri;
  //       setSelectedImage4([abc, ...selectedImage4]);
  //     }
  //   });
  // };

  const Imagesview = (index, item) => (
    <View
      key={index}
    // style={[styles.documentContainer, { marginLeft: 15 }]}
    >
      <Image
        style={[styles.documentContainer, { marginLeft: 15 }]}
        source={{ uri: item }}
      />
      <TouchableOpacity
        style={{
          position: "absolute",
          backgroundColor: Colors.primary,
          borderRadius: 3,
          padding: 3,
          right: 5,
          top: 15,
        }}
        onPress={() => {
          setImageShow1(item);
          console.log("Index to delete:", index);
          setIndexToDelete(index);
          toggleModal();
        }}
      >
        <Image
          source={IMAGES.dots}
          style={{ height: 16, width: 16 }}
          tintColor={Colors.white}
        />
      </TouchableOpacity>
    </View>
  );
  const TripDetalis = () => {
    return (
      <>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.titleText}>Tender Confirmation</Text>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              style={{ flexDirection: "row" }}
            >
              <TouchableOpacity
                // onPress={openGallery}
                // onPress={handleDocumentSelection}
                onPress={toggleModal2}
                style={styles.documentContainer}
              >
                <Image
                  style={{ height: 24, width: 24 }}
                  source={IMAGES.image2}
                />
              </TouchableOpacity>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {selectedImage.slice(0, 2).map((item, index) => (
                  <>{Imagesview(index, item)}</>
                ))}
              </ScrollView>
            </ScrollView>
          </View>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.titleText}>Proof of Delivery</Text>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              style={{ flexDirection: "row" }}
            >
              <TouchableOpacity
                // onPress={openGallery1}
                onPress={toggleModal2}
                style={styles.documentContainer}
              >
                <Image
                  style={{ height: 24, width: 24 }}
                  source={IMAGES.image2}
                />
              </TouchableOpacity>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {selectedImage1.slice(0, 2).map((item, index) => (
                  <>{Imagesview(index, item)}</>
                ))}
              {/* {fileResponse&&  <Image
        style={[styles.documentContainer, { marginLeft: 15 }]}
        source={{ uri: fileResponse[0].uri }}
      />} */}
              </ScrollView>
            </ScrollView>
          </View>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.titleText}>Lumper Fee</Text>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              style={{ flexDirection: "row" }}
            >
              <TouchableOpacity
                // onPress={openGallery2}
                onPress={toggleModal2}
                style={styles.documentContainer}
              >
                <Image
                  style={{ height: 24, width: 24 }}
                  source={IMAGES.image2}
                />
              </TouchableOpacity>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {selectedImage2.slice(0, 2).map((item, index) => (
                  <>{Imagesview(index, item)}</>
                ))}
              </ScrollView>
            </ScrollView>
          </View>
          <View style={{ marginHorizontal: 24 }}>
            <Text style={styles.titleText}>Extra Documents</Text>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              style={{ flexDirection: "row" }}
            >
              <TouchableOpacity
                // onPress={openGallery4}
                onPress={toggleModal2}
                style={styles.documentContainer}
              >
                <Image
                  style={{ height: 24, width: 24 }}
                  source={IMAGES.image2}
                />
              </TouchableOpacity>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {selectedImage4.slice(0, 2).map((item, index) => (
                  <>{Imagesview(index, item)}</>
                ))}
              </ScrollView>
            </ScrollView>
          </View>
        </ScrollView>
      </>
    );
  };

  const Expenseee = () => {
    // Create a new array with the TouchableOpacity as the first item
    const dataWithButton = [{ isButton: true }, ...selectedImage3];

    const renderItem = ({ item, index }) => {
      if (item.isButton) {
        return (
          <TouchableOpacity
            // onPress={openGallery3}
            onPress={toggleModal2}
            style={[styles.documentContainer, { marginRight: 15 }]}
          >
            <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
          </TouchableOpacity>
        );
      } else {
        return (
          <View style={styles.itemContainer}>
            <Image style={styles.image} source={{ uri: item }} />
            <TouchableOpacity
              style={{
                position: "absolute",
                backgroundColor: Colors.primary,
                borderRadius: 3,
                padding: 3,
                right: 5,
                top: 5,
              }}
              onPress={() => {
                console.log("Index to delete:", index);
                setIndexToDelete(index);
                toggleModal();
              }}
            >
              <Image
                source={IMAGES.dots}
                style={{ height: 16, width: 16 }}
                tintColor={Colors.white}
              />
            </TouchableOpacity>
          </View>
        );
      }
    };

    return (
      <View style={{ marginHorizontal: 24 }}>
        <FlatList
          bounces={false}
          data={dataWithButton}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          numColumns={3}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  };
  const [fileResponse, setFileResponse] = useState([]);

  // const handleDocumentSelection = useCallback(async () => {
  //   try {
  //     const response = await DocumentPicker.pick({
  //       presentationStyle: "fullScreen",
  //     });
  //     setFileResponse(response);
  //     console.log('response',response);
  //   } catch (err) {
  //     if (DocumentPicker.isCancel(err)) {
  //       // console.warn("Canceled");
  //     } else {
  //       // console.warn(err);
  //     }
  //   }
  // }, []);
  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: "fullScreen",
      });
      console.log('Document Picker Response:', response);
      if (response && response.length > 0) {
        setFileResponse(response);
        setSelectedImage4((prev) => [...prev, response[0].uri]);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Document selection canceled');
      } else {
        console.error('Document selection error:', err);
      }
    }
  }, []);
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
        {imageshow && (
          <>
            <View
              style={{
                position: "absolute",
                alignSelf: "center",
                height: "95%",
                width: "96%",
                backgroundColor: "blue",
                borderRadius: 20,
                marginTop: 20,
              }}
            >
              <Image
                style={{ height: "100%", width: "100%" }}
                source={{ uri: imageshow1 }}
              />
              <TouchableOpacity
                onPress={() => setImageShow("")}
                style={[
                  {
                    backgroundColor: Colors.white,
                    position: "absolute",
                    right: 20,
                    top: 20,
                    padding: 4,
                    borderRadius: 5,
                  },
                ]}
              >
                <Image source={IMAGES.close} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
      <Modal
        isVisible={isModalVisible2}
        onBackdropPress={toggleModal2}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.modalTitle}>More Option</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal2}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity
                onPress={handleDocumentSelection}
                style={styles.row}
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
            <TouchableOpacity style={styles.row} onPress={openGallery}>
              <Image style={styles.icon} source={IMAGES.gallary} />
              <Text style={styles.modalAction2}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* <CustomButton onPress={addExpense} title={"Submit"} /> */}
      </Modal>
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.modalTitle}>More Option</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity
                onPress={() => {
                  setModalVisible(false), setImageShow(IMAGES.licence);
                }}
                style={styles.row}
              >
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.eye}
                />
                <Text style={styles.modalAction2}>View</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity style={styles.row}>
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.download2}
                />

                <Text style={styles.modalAction2}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.modalContent2}>
            <TouchableOpacity style={styles.row} onPress={handleDelete}>
              <Image style={styles.icon} source={IMAGES.deleted} />
              <Text style={styles.modalAction2}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* <CustomButton onPress={addExpense} title={"Submit"} /> */}
      </Modal>
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.modalTitle}>More Option</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity
                onPress={() => {
                  setModalVisible(false), setImageShow(IMAGES.licence);
                }}
                style={styles.row}
              >
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.eye}
                />
                <Text style={styles.modalAction2}>View</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{ borderBottomWidth: 1, borderBottomColor: Colors.border }}
          >
            <View style={styles.modalContent2}>
              <TouchableOpacity style={styles.row}>
                <Image
                  style={styles.icon}
                  tintColor={Colors.primary}
                  source={IMAGES.download2}
                />

                <Text style={styles.modalAction2}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.modalContent2}>
            <TouchableOpacity style={styles.row} onPress={handleDelete}>
              <Image style={styles.icon} source={IMAGES.deleted} />
              <Text style={styles.modalAction2}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* <CustomButton onPress={addExpense} title={"Submit"} /> */}
      </Modal>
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
  titleText: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 15,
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
  modal: {
    margin: 0,
    bottom: 0,
    position: "absolute",
    backgroundColor: Colors.white,
    width: "100%",
    borderRadius: 10,
    paddingVertical: 35,
    // marginTop:30
  },
  modalContent: {
    marginHorizontal: 24,
    // marginTop:-7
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
  modal2: {
    margin: 0,
    bottom: 70,
    position: "absolute",
    backgroundColor: Colors.white,
    // width: '100%',
    borderRadius: 10,
    // paddingVertical: 35,
    height: 160,
    // width:147,
    alignItems: "center",
  },
  modalContent2: {
    // marginHorizontal: 24,
    // alignItems:'center'
    marginLeft: "35%",
  },
  modalTitle2: {
    fontSize: 15,
    fontFamily: SemiBold,
  },
  modalAction2: {
    // padding: 10,
    fontSize: 13,
    color: Colors.black,
    fontFamily: Regular,
    paddingLeft: 10,
    marginTop: 10,
  },
  itemContainer: {
    marginRight: 15,
    height: 90,
    width: 90,
    borderRadius: 7,
    overflow: "hidden",
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  image: {
    height: "100%",
    width: "100%",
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
});
