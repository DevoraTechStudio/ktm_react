import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Header from '../componets/header'
import { Colors } from '../constant/colors'
import { Medium, Regular } from '../constant/styles'
import { IMAGES } from '../constant/images'

const Drivers = () => {
    const data = [
        {
          id: '1',
          name: 'Jordan Whitt',
          address1: '87 Wern Ddu Lane',
          address2: 'Helland Bridge',
        },
        {
          id: '2',
          name: 'Taylor Nicole',
          address1: '40 Broomfield Place',
          address2: '39 Grenoble Road',
        },
      ];
      const Item = ({ name, address1, address2 }) => (
        <View style={styles.itemContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.address}>{address1} -----> {address2}</Text>
          </View>
          <TouchableOpacity style={styles.iconContainer}>
            {/* <Icon name="phone" size={24} color="#fff" /> */}
            <Image source={IMAGES.call} style={{height:40,width:40}} tintColor={Colors.primary}/>
          </TouchableOpacity>
        </View>
      );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
    <Header
      back
      title={"Drivers"}
    />
     <FlatList
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Item name={item.name} address1={item.address1} address2={item.address2} />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
    </SafeAreaView>
  )
}

export default Drivers

const styles = StyleSheet.create({
    itemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    //   padding: 16,
      backgroundColor: '#fff',
      marginHorizontal:24,paddingVertical:15
    },
    textContainer: {
      flex: 1,
    },
    name: {
      fontSize: 15,
    //   fontWeight: 'bold',
      marginBottom: 4,
      fontFamily:Medium,
      color: Colors.black,
    },
    address: {
      fontSize: 13,
      color: Colors.bluegray,
      fontFamily:Regular

    },
    iconContainer: {
    //   backgroundColor: '#007bff',
    //   borderRadius: 20,
    //   padding: 8,
    },
    separator: {
      height: 1,
      backgroundColor: '#e0e0e0',
      marginHorizontal: 24,
    },
  });
  