// import { FlatList, Image, ImageBackground, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Colors } from '../constant/colors'
// import Header from '../componets/header'
// import { IMAGES } from '../constant/images'
// import { Medium } from '../constant/styles'
// import { RFValue } from 'react-native-responsive-fontsize'
// const DATA = [
//   { title: "Name", dis: "Josh", icon: IMAGES.name },
//   { title: "Phone Number", dis: "+1 1234567891", icon: IMAGES.call },
//   { title: "Address", dis: "21, Palm - Mina Jebel Ali - Dubai - United Arab Emirates, 563289", icon: IMAGES.location },
//   { title: "Date of Birth", dis: "12/12/1998", icon: IMAGES.calander },
// ]
// const DATA1 = [
//   { title: "Rating", icon: IMAGES.star },
//   { title: "About Us", icon: IMAGES.info },
//   { title: "Send Feedback", icon: IMAGES.share },
//   { title: "Log Out", icon: IMAGES.logout },
//   { title: "Delete Account", icon: IMAGES.delete },
// ]
// const Profile = () => {
//   const renderItem = ({ item }) => (
//     <View style={styles.item}>
//       <Image source={item.icon} style={styles.icon} />
//       <View style={styles.textContainer}>
//         <Text style={styles.title}>{item.title}</Text>
//         {item.dis && <Text style={styles.description}>{item.dis}</Text>}
//       </View>
//     </View>
//   );
//   return (
//     <SafeAreaView style={{
//       flex: 1, backgroundColor: Colors.white
//     }}>
//       <StatusBar backgroundColor={Colors.white} barStyle={'dark-content'} />
//       <Header
//         title={"Profile"}
//         edit
//         back
//       />
//       <ScrollView showsVerticalScrollIndicator={false}>
//         <View style={{ marginTop: 20, marginHorizontal: 24, height: '12%', borderRadius: 10, borderColor: Colors.gray4, borderWidth: 1, flexDirection: 'row', paddingHorizontal: 10, alignItems: 'center' }}>
//           {/* <ImageBackground resizeMode='stretch' source={IMAGES.background} style={{ height: '100%', width: '100%', paddingHorizontal: 24, borderRadius: 10, alignSelf: 'center', flexDirection: 'row', alignItems: 'center' }} > */}

//           <View style={{ backgroundColor: '#E6EFF7', height: 80, width: 80, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
//             <View style={{ backgroundColor: '#C4DAED', height: 70, width: 70, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
//               <Image source={IMAGES.user} style={{ height: 60, width: 60, borderRadius: 30 }} />
//             </View>
//           </View>
//           <View style={{ paddingLeft: 10 }} >
//             <Text style={styles.text}>JOSH@GMAIL.COM</Text>
//             <View style={{ backgroundColor: Colors.gray3, borderRadius: 7, marginTop: 5, width: 120 }}>
//               <Text style={[styles.text, { marginTop: 0, paddingVertical: 5, alignSelf: 'center', fontSize: 12 }]}>Unverified</Text></View>
//           </View>
//           {/* </ImageBackground> */}
//         </View>
//         <View>
//           <FlatList
//             bounces={false}
//             data={DATA}
//             renderItem={renderItem}
//             contentContainerStyle={{ marginHorizontal: 24, marginTop: 20 }}
//             keyExtractor={(item, index) => index.toString()}
//             ListHeaderComponent={() => (
//               <Text style={[styles.title, { paddingBottom: 15, fontSize: 18 }]}>General</Text>
//             )}
//           />
//           <FlatList
//             bounces={false}
//             data={DATA1}
//             renderItem={renderItem}
//             contentContainerStyle={{ marginHorizontal: 24, marginTop: 20, marginBottom: 100 }}
//             keyExtractor={(item, index) => index.toString()}
//             ListHeaderComponent={() => (
//               <Text style={[styles.title, { paddingBottom: 15, fontSize: 18 }]}>More Option</Text>
//             )}
//           /></View>
//       </ScrollView>
//     </SafeAreaView>

//   )
// }

// export default Profile

// const styles = StyleSheet.create({
//   text: {
//     fontSize: 14, fontFamily: Medium, color: Colors.black, marginTop: 5,
//   }, item: {
//     flexDirection: 'row',
//     paddingVertical: 10,
//     alignItems: 'center',
//   },
//   icon: {
//     width: RFValue(40),
//     height: RFValue(40),
//     marginRight: 10,
//   },
//   textContainer: {
//     flex: 1,
//   },
//   title: {
//     fontSize: 16,
//     fontFamily: Medium,
//     color: Colors.black,
//   },
//   description: {
//     fontSize: 13,
//     color: Colors.textGray,
//     fontFamily: Medium, marginTop: 2
//   },
// })import { FlatList, Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Modal from 'react-native-modal';
import { Colors } from '../constant/colors';
import Header from '../componets/header';
import { IMAGES } from '../constant/images';
import { Medium, SemiBold } from '../constant/styles';
import { RFValue } from 'react-native-responsive-fontsize';
import { FlatList, Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const DATA = [
  { title: "Name", dis: "Josh", icon: IMAGES.name },
  { title: "Phone Number", dis: "+1 1234567891", icon: IMAGES.call },
  { title: "Address", dis: "21, Palm - Mina Jebel Ali - Dubai - United Arab Emirates, 563289", icon: IMAGES.location },
  { title: "Date of Birth", dis: "12/12/1998", icon: IMAGES.calander },
];

const DATA1 = [
  { title: "Rating", icon: IMAGES.star },
  { title: "About Us", icon: IMAGES.info },
  { title: "Send Feedback", icon: IMAGES.share },
  { title: "Log Out", icon: IMAGES.logout },
  { title: "Delete Account", icon: IMAGES.delete },
];

const Profile = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');

  const toggleModal = (type = '') => {
    setModalType(type);
    setModalVisible(!isModalVisible);
  };

  const handleAction = () => {
    if (modalType === 'logout') {
      navigation.navigate("Login")
      // Handle logout logic here
      console.log('User logged out');
    } else if (modalType === 'deleteAccount') {
      navigation.navigate("Login")
      // Handle delete account logic here
      console.log('User account deleted');
    }
    toggleModal();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => {
      if (item.title === "Log Out") {
        toggleModal('logout');
      } else if (item.title === "Delete Account") {
        toggleModal('deleteAccount');
      }
    }}>
      <Image source={item.icon} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        {item.dis && <Text style={styles.description}>{item.dis}</Text>}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar backgroundColor={Colors.white} barStyle={'dark-content'} />
      <Header title={"Profile"} edit back />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileContainer}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileInnerImageContainer}>
              <Image source={IMAGES.user} style={styles.profileImage} />
            </View>
          </View>
          <View style={styles.profileTextContainer}>
            <Text style={styles.text}>JOSH@GMAIL.COM</Text>
            <View style={styles.unverifiedContainer}>
              <Text style={styles.unverifiedText}>Unverified</Text>
            </View>
          </View>
        </View>
        <View>
          <FlatList
            bounces={false}
            data={DATA}
            renderItem={renderItem}
            contentContainerStyle={styles.flatListContainer}
            keyExtractor={(item, index) => index.toString()}
            ListHeaderComponent={() => (
              <Text style={[styles.title, styles.headerText]}>General</Text>
            )}
          />
          <FlatList
            bounces={false}
            data={DATA1}
            renderItem={renderItem}
            contentContainerStyle={[styles.flatListContainer, { marginBottom: 100 }]}
            keyExtractor={(item, index) => index.toString()}
            ListHeaderComponent={() => (
              <Text style={[styles.title, styles.headerText]}>More Option</Text>
            )}
          />
        </View>
      </ScrollView>

      <Modal isVisible={isModalVisible} onBackdropPress={() => toggleModal()}>
        <View style={styles.modalContent}>
          <Image source={modalType === 'logout' ? IMAGES.logout1 : IMAGES.delete1} style={{
            height
              : 60, width: 60
          }} />
          <Text style={styles.modalTitle}>{modalType === 'logout' ? 'Are You Sure You Want to Log Out Account?' : 'Are You Sure You Want to Delete Account?'}</Text>
          <Text style={styles.modalMessage}>
            {modalType === 'logout' ? 'You will not be able to recover them afterwards.' : 'You will not be able to recover them afterwards.'}
          </Text>
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.button} onPress={() => toggleModal()}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={handleAction}>
              <Text style={[styles.buttonText, styles.confirmButtonText]}>{modalType === 'logout' ? 'Yes, Log Out' : 'Yes, Delete'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  text: {
    fontSize: 14, fontFamily: Medium, color: Colors.black, marginTop: 5,
  },
  item: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  icon: {
    width: RFValue(40),
    height: RFValue(40),
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontFamily: Medium,
    color: Colors.black,
  },
  description: {
    fontSize: 13,
    color: Colors.textGray,
    fontFamily: Medium, marginTop: 2
  },
  profileContainer: {
    marginTop: 20,
    marginHorizontal: 24,
    height: '12%',
    borderRadius: 10,
    borderColor: Colors.gray4,
    borderWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  profileImageContainer: {
    backgroundColor: '#E6EFF7',
    height: 80,
    width: 80,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInnerImageContainer: {
    backgroundColor: '#C4DAED',
    height: 70,
    width: 70,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  profileTextContainer: {
    paddingLeft: 10,
  },
  unverifiedContainer: {
    backgroundColor: Colors.gray3,
    borderRadius: 7,
    marginTop: 5,
    width: 120,
  },
  unverifiedText: {
    marginTop: 0,
    paddingVertical: 5,
    alignSelf: 'center',
    fontSize: 12,
    fontFamily: Medium,
    color: Colors.black,
  },
  flatListContainer: {
    marginHorizontal: 24,
    marginTop: 20,
  },
  headerText: {
    paddingBottom: 15,
    fontSize: 18,
  },
  modalContent: {
    backgroundColor: Colors.white,
    // padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 15, paddingVertical: 15, paddingHorizontal: 24
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 10,
    textAlign: 'center',
    marginTop: 10
  },
  modalMessage: {
    fontSize: 14,
    color: Colors.textGray,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    paddingVertical: 10,
    // paddingHorizontal: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginHorizontal: 10,
    width: "45%", alignItems: 'center'
  },
  buttonText: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Medium
  },
  confirmButton: {
    backgroundColor: Colors.primary,
  },
  confirmButtonText: {
    color: Colors.white,
  },
});
