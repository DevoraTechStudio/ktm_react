import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'

const Delivery = () => {
  return (
    <SafeAreaView style={{
      flex: 1, backgroundColor: Colors.white
    }}>
      <Header
        back
        title={"Deliveries"}
      />
      </SafeAreaView>
  )
}

export default Delivery

const styles = StyleSheet.create({})