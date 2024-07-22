import {
  Image,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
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

const Documents = () => {
  const options = ["Trip Documents", "Expenses"];
  const [selectedOption, setSelectedOption] = useState("Trip Documents");
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState([]);
  const [selectedImage1, setSelectedImage1] = useState([]);
  const [selectedImage2, setSelectedImage2] = useState([]);
  const [selectedImage3, setSelectedImage3] = useState([]);
  const [selectedImage4, setSelectedImage4] = useState([]);
  const [newExpense, setNewExpense] = useState({
    document: "",
    selectedImage: null,
  });
  const [expenses, setExpenses] = useState([]);
  const [activeDocument, setActiveDocument] = useState(null);

  const handleOption = (option) => {
    setSelectedOption(option);
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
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
  const openGallery1 = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const abc = response.assets[0].uri;
        setSelectedImage1([abc, ...selectedImage1]);
      }
    });
  };
  const openGallery2 = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const abc = response.assets[0].uri;
        setSelectedImage2([abc, ...selectedImage2]);
      }
    });
  };
  const openGallery3 = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      selectionLimit: 0,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const uris = response.assets.map((asset) => asset.uri);
        setSelectedImage3([...selectedImage3, ...uris]);
      }
    });
  };
  const openGallery4 = () => {
    const options = {
      title: "Image Picker",
      mediaType: "photo",
      quality: 0.5,
      // selectionLimit: 0,
    };
    launchImageLibrary(options, (response) => {
      if (!response.didCancel && response.assets) {
        const uris = response.assets.map((asset) => asset.uri);
        setSelectedImage4([...selectedImage4, ...uris]);
      }
    });
  };

  const addExpense = () => {
    if (newExpense.selectedImage && newExpense.document) {
      setExpenses([...expenses, newExpense]);
      setNewExpense({ document: "", selectedImage: null });
      toggleModal();
    } else {
      alert("Please fill in all required fields.");
    }
  };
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
          right: 10,
          top: 15,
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
              onPress={openGallery}
              style={styles.documentContainer}
            >
              <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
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
              onPress={openGallery1}
              style={styles.documentContainer}
            >
              <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {selectedImage1.slice(0, 2).map((item, index) => (
                <>{Imagesview(index, item)}</>
              ))}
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
              onPress={openGallery2}
              style={styles.documentContainer}
            >
              <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {selectedImage2.slice(0, 2).map((item, index) => (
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
              onPress={openGallery4}
              style={styles.documentContainer}
            >
              <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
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
  const Expenseee = () => (
    <View style={{ marginHorizontal: 24 }}>
      <TouchableOpacity onPress={openGallery3} style={styles.documentContainer}>
        <Image style={{ height: 24, width: 24 }} source={IMAGES.image2} />
      </TouchableOpacity>

      <FlatList
        bounces={false}
        data={selectedImage3}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image style={styles.image} source={{ uri: item }} />
          </View>
        )}
        numColumns={3}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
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
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.modalTitle}>Upload New Document</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
          <View style={styles.priceImageRow}>
            <Input
              iconSource={IMAGES.document}
              height={heightPercentageToDP("7")}
              width={wp("70%")}
              value={newExpense.document}
              onChangeText={(txt) =>
                setNewExpense({ ...newExpense, document: txt })
              }
              validation={"*"}
              title={"Document"}
              placeholder="Enter Document Name"
              marginHorizontal={1}
            />
            <TouchableOpacity onPress={openGallery}>
              <Image
                source={
                  newExpense.selectedImage
                    ? { uri: newExpense.selectedImage }
                    : IMAGES.image
                }
                style={styles.cameraImage}
              />
            </TouchableOpacity>
          </View>
        </View>
        <CustomButton onPress={addExpense} title={"Submit"} />
      </Modal>
      <Modal
        isVisible={!!activeDocument}
        onBackdropPress={() => setActiveDocument(null)}
        style={styles.modal2}
      >
        <View style={styles.modalContent2}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              style={{ height: 20, width: 20 }}
              tintColor={Colors.primary}
              source={IMAGES.eye}
            />
            <TouchableOpacity onPress={() => console.log("View document")}>
              <Text style={styles.modalAction2}>View</Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <Image
              style={{ height: 20, width: 20 }}
              tintColor={Colors.primary}
              source={IMAGES.image2}
            />
            <TouchableOpacity onPress={() => console.log("View document")}>
              <Text style={styles.modalAction2}>Upload</Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <Image
              style={{ height: 20, width: 20 }}
              tintColor={Colors.primary}
              source={IMAGES.download2}
            />
            <TouchableOpacity onPress={() => console.log("View document")}>
              <Text style={styles.modalAction2}>Download</Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <Image style={{ height: 20, width: 20 }} source={IMAGES.deleted} />
            <TouchableOpacity onPress={() => console.log("View document")}>
              <Text style={styles.modalAction2}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  },
  modalContent: {
    marginHorizontal: 24,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
  },
  closeButton: {
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 40,
    width: 40,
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
  modal2: {
    margin: 0,
    bottom: 70,
    position: "absolute",
    backgroundColor: Colors.white,
    // width: '100%',
    borderRadius: 10,
    // paddingVertical: 35,
    height: 160,
    // width:147
  },
  modalContent2: {
    marginHorizontal: 24,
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
  },
  itemContainer: {
    marginRight: 15,
    height: 90,
    width: 90,
    borderRadius: 7,
    overflow: "hidden",
    marginTop: 10,
  },
  image: {
    height: "100%",
    width: "100%",
  },
});
