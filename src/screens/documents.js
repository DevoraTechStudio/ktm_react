import { Image, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../constant/colors';
import { Medium, Regular, SemiBold } from '../constant/styles';
import { IMAGES } from '../constant/images';
import Modal from 'react-native-modal';
import Input from '../componets/input';
import { heightPercentageToDP, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CustomButton from '../componets/button';
import { RFValue } from 'react-native-responsive-fontsize';
import { launchImageLibrary } from 'react-native-image-picker';

const Documents = () => {
  const options = ['Trip Documents', 'Expenses'];
  const [selectedOption, setSelectedOption] = useState('Trip Documents');
  const [isModalVisible, setModalVisible] = useState(false);
  const [newExpense, setNewExpense] = useState({ document: '', selectedImage: null });
  const [expenses, setExpenses] = useState([]);
  const [activeDocument, setActiveDocument] = useState(null); // Add this state

  const tripDocuments = [
    { title: 'Tender Confirmation', name: 'tenderconfirmation.PDF', icon: IMAGES.pdf },
    { title: 'Proof of Delivery', name: 'proofofdelivery.PDF', icon: IMAGES.pdf },
    { title: 'Lumper Fee', name: 'lumperfees.PNG', icon: IMAGES.png },
  ];

  const expensesDocuments = [
    { name: 'fuelbill.PNG', icon: IMAGES.png },
  ];

  const handleOption = (option) => {
    setSelectedOption(option);
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const openGallery = () => {
    const options = {
      title: 'Image Picker',
      mediaType: 'photo',
      quality: 0.5,
    };
    launchImageLibrary(options, response => {
      if (!response.didCancel && response.assets) {
        setNewExpense({ ...newExpense, selectedImage: response.assets[0].uri });
      }
    });
  };

  const addExpense = () => {
    if (newExpense.selectedImage && newExpense.document) {
      setExpenses([...expenses, newExpense]);
      setNewExpense({ document: '', selectedImage: null });
      toggleModal();
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const renderDocument = ({ item }) => (
    <View>
      {item.title && <Text style={styles.titleText}>{item.title}</Text>}
      <View style={styles.documentContainer}>
        <View style={styles.documentRow}>
          <Image style={styles.documentIcon} source={item.icon} />
          <View style={styles.documentTextContainer}>
            <Text style={styles.documentText}>{item.name}</Text>
          </View>
          <View style={styles.documentActions}>
            <TouchableOpacity
              style={styles.documentAction}
              onPress={() => setActiveDocument(item)}
            >
              <Image style={styles.documentActionIcon} source={IMAGES.dots} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  const documents = selectedOption === 'Trip Documents' ? tripDocuments : selectedOption === 'Expenses' ? expensesDocuments : [];

  return (
    <>
      <View style={{ flex: 1, backgroundColor: Colors.white }}>
        <View style={styles.optionContainer}>
          <TouchableOpacity
            style={[styles.optionButton, selectedOption === 'Trip Documents' && styles.selectedOptionButton]}
            onPress={() => handleOption('Trip Documents')}
          >
            <Text style={[styles.optionButtonText, selectedOption === 'Trip Documents' && styles.selectedOptionButtonText]}>
              Trip Documents
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.optionButton, selectedOption === 'Expenses' && styles.selectedOptionButton]}
            onPress={() => handleOption('Expenses')}
          >
            <Text style={[styles.optionButtonText, selectedOption === 'Expenses' && styles.selectedOptionButtonText]}>
              Expenses
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.documentListContainer}>
          <FlatList
            data={documents}
            renderItem={renderDocument}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
        <TouchableOpacity
          style={{
            height: 55,
            width: 327,
            borderWidth: 1,
            borderColor: Colors.primary,
            borderRadius: 7,
            position: 'absolute',
            bottom: 15,
            justifyContent: 'center',
            flexDirection: 'row',
            marginHorizontal: 24,
          }}
          onPress={toggleModal}
        >
          <Image style={{ height: 24, width: 24, marginTop: 13 }} source={IMAGES.image2} />
          <Text style={{ alignSelf: 'center', paddingLeft: 10 }}>Upload New Document</Text>
        </TouchableOpacity>
      </View>
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.modalTitle}>Upload New Document</Text>
            <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
              <Image source={IMAGES.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
          <View style={styles.priceImageRow}>
            <Input
              iconSource={IMAGES.document}
              height={heightPercentageToDP('7')}
              width={wp('70%')}
              value={newExpense.document}
              onChangeText={(txt) => setNewExpense({ ...newExpense, document: txt })}
              validation={'*'}
              title={'Document'}
              placeholder="Enter Document Name"
              marginHorizontal={1}
            />
            <TouchableOpacity onPress={openGallery}>
              <Image source={newExpense.selectedImage ? { uri: newExpense.selectedImage } : IMAGES.image} style={styles.cameraImage} />
            </TouchableOpacity>
          </View>
        </View>
        <CustomButton onPress={addExpense} title={'Submit'} />
      </Modal>
      <Modal
        isVisible={!!activeDocument}
        onBackdropPress={() => setActiveDocument(null)}
        style={styles.modal2}
      >
        <View style={styles.modalContent2}>
          <View style={{flexDirection:'row',alignItems:'center'}}>
            <Image style={{height:20,width:20}} tintColor={Colors.primary} source={IMAGES.eye}/>
          <TouchableOpacity onPress={() => console.log('View document')}>
            <Text style={styles.modalAction2}>View</Text>
          </TouchableOpacity>
          </View>
          <View style={{flexDirection:'row',alignItems:'center',marginTop:20}}>
            <Image style={{height:20,width:20}} tintColor={Colors.primary} source={IMAGES.image2}/>
          <TouchableOpacity onPress={() => console.log('View document')}>
            <Text style={styles.modalAction2}>Upload</Text>
          </TouchableOpacity>
          </View>
          <View style={{flexDirection:'row',alignItems:'center',marginTop:20}}>
            <Image style={{height:20,width:20}} tintColor={Colors.primary} source={IMAGES.download2}/>
          <TouchableOpacity onPress={() => console.log('View document')}>
            <Text style={styles.modalAction2}>Download</Text>
          </TouchableOpacity>
          </View>
          <View style={{flexDirection:'row',alignItems:'center',marginTop:20}}>
            <Image style={{height:20,width:20}}  source={IMAGES.deleted}/>
          <TouchableOpacity onPress={() => console.log('View document')}>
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
    height: 46,
    width: 230,
    borderWidth: 1,
    flexDirection: 'row',
    borderColor: Colors.border,
    borderRadius: 8,
    marginVertical: 24,
    paddingVertical: 4,
    paddingHorizontal: 5,
  },
  optionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 36,
    flex: 1,
    marginHorizontal: 2,
    borderRadius: 8,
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
    height: 62,
    borderRadius: 7,
    marginTop: 10,
    justifyContent: 'center',
    paddingLeft: 5,
  },
  documentRow: {
    flexDirection: 'row',
  },
  documentIcon: {
    height: 45,
    width: 45,
  },
  documentTextContainer: {
    justifyContent: 'center',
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
    marginTop: 24,
  },
  documentActions: {
    position: 'absolute',
    right: 0,
    flexDirection: 'row',
    marginTop: 7,
  },
  documentAction: {
    height: 30,
    width: 30,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 10,
  },
  documentDownload: {
    backgroundColor: Colors.primary,
  },
  documentActionIcon: {
    height: 16,
    width: 16,
    alignSelf: 'center',
  },
  modal: {
    margin: 0,
    bottom: 0,
    position: 'absolute',
    backgroundColor: Colors.white,
    width: '100%',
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    height: 24,
    width: 24,
  },
 
  priceImageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    position: 'absolute',
    backgroundColor: Colors.white,
    // width: '100%',
    borderRadius: 10,
    // paddingVertical: 35,
    height:160,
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
    fontFamily:Regular,
    paddingLeft:10
  },
});
