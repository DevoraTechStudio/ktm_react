import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../componets/header'
import { Colors } from '../constant/colors'
import { IMAGES } from '../constant/images'

const Notification = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Header
        back
        title={"Notification"}
      />
      <Image source={IMAGES.no} resizeMode='stretch' style={{ height: 260, width: 300, alignSelf: 'center', marginTop: 150 }} />
    </SafeAreaView>
  )
}

export default Notification

const styles = StyleSheet.create({})