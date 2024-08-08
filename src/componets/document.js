import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";
import { Colors } from "../constant/colors";
import { Medium, Regular, SemiBold } from "../constant/styles";
import { IMAGES } from "../constant/images";

const Documentss = ({ title }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [indexToDelete, setIndexToDelete] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible2, setModalVisible2] = useState(false);

  const handleDelete = () => {
    if (indexToDelete !== null) {
      setSelectedFiles((prevItems) =>
        prevItems.filter((_, itemIndex) => itemIndex !== indexToDelete)
      );
      setIndexToDelete(null);
      toggleModal();
    }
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
        const uri = response.assets[0].uri;
        setSelectedFiles([{ uri, type: "image" }, ...selectedFiles]);
        toggleModal2(false);
      }
    });
  };

  const handleDocumentSelection = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      if (result && result.length > 0) {
        const uri = result[0].uri;
        const fileType = result[0].type;
        if (fileType.startsWith("image/")) {
          setSelectedFiles([{ uri, type: "image" }, ...selectedFiles]);
        } else {
          setSelectedFiles([{ uri, type: "document" }, ...selectedFiles]);
        }
        toggleModal2(false);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
      } else {
        console.error(err);
      }
    }
  };


  const ImagesView = ({ index, item }) => (
    <View key={index} style={styles.itemContainer}>
      {item.type === "image" ? (
        <Image style={styles.image} source={{ uri: item.uri }} />
      ) : (
        <View style={styles.documentContainer}>
          <Image source={IMAGES.doc} style={styles.documentIcon} />
          <Text style={styles.documentText}>Document</Text>
        </View>
      )}
      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => {
          setIndexToDelete(index);
          toggleModal();
        }}
      >
        <Image
          source={IMAGES.dots}
          style={styles.optionIcon}
          tintColor={Colors.white}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ marginHorizontal: 24 }}>
          <Text style={styles.titleText}>{title}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              onPress={toggleModal2}
              style={styles.addContainer}
            >
              <Image style={styles.addIcon} source={IMAGES.image2} />
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {selectedFiles.slice(0, 2).map((item, index) => (
                <ImagesView key={index} index={index} item={item} />
              ))}
            </ScrollView>
          </ScrollView>
        </View>
      </ScrollView>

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
                onPress={handleDocumentSelection}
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
      </Modal>
    </>
  );
};

export default Documentss;

const styles = StyleSheet.create({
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
   
  },
  addIcon: {
    height: 24,
    width: 24,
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
//   documentContainer: {
//     justifyContent: "center",
//     alignItems: "center",
//   },
  documentIcon: {
    height: 35,
    width: 35,
    justifyContent: "center",
    alignSelf:'center'
  },
  documentText: {
    fontSize: 10,
    fontFamily: Regular,
    color: Colors.black,
    alignSelf:'center',
    marginTop:20,
  },
  optionButton: {
    position: "absolute",
    top: 5,
    right: 5,
    height: 20,
    width: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary,
    borderRadius: 7,
    zIndex: 1, 
  },
  optionIcon: {
    height: 16,
    width: 16,
  },
  titleText: {
    fontSize: 14,
    fontFamily: Medium,
    color: Colors.black,
    marginTop: 15,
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
});
