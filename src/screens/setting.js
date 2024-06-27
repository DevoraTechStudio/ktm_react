import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import { IMAGES } from '../constant/images'
import { SemiBold } from '../constant/styles'
const DATA = [
  // { title: 'Trucks and Trailer Info', icon: IMAGES.truck },
  // { title: 'Driving licence', icon: IMAGES.licence },
  { title: 'Leave Form', icon: IMAGES.form },
]
const Setting = ({ navigation }) => {
  const renderItem = ({ item, index }) => (
    <TouchableOpacity

      onPress={() => {
        if (index === 0) {
          navigation.navigate("TruckInfo");
        } else if (index === 1) {
          navigation.navigate("UploadLicence");
        } else {
          navigation.navigate("LeaveForm");
        }
      }}
      style={styles.item}>
      <Image source={item.icon} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <Image source={IMAGES.next} style={{ height: 28, width: 28 }} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{
      flex: 1, backgroundColor: Colors.white
    }}>
      <Header
        back
        title={"Setting"}
      />
      <FlatList
        bounces={false}
        data={DATA}
        renderItem={renderItem}
        contentContainerStyle={{ marginTop: 20 }}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => (
          <View style={{ height: 0.8, backgroundColor: Colors.gray1, marginHorizontal: 24, marginVertical: 5 }} />
        )}
      />
    </SafeAreaView>
  )
}

export default Setting

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center', marginHorizontal: 24
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontFamily: SemiBold, color: Colors.black
  },
})