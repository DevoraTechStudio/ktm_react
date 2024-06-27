import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'

const Trailer = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
    <Header
      back
      title={"Trailer"}
    />
  </SafeAreaView>
  )
}

export default Trailer

const styles = StyleSheet.create({})