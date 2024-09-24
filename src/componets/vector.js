import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { IMAGES } from '../constant/images'
import { bottamText, dis, title } from '../constant/styles'

const Vector = ({titile,discriprion}) => {
    return (
        <View style={{ alignItems: 'center' }}>
            <Image source={IMAGES.truckk} style={{ height: 140, width: 300, marginTop: 20 }} />
            <Text style={{ ...title ,marginTop:10,fontSize:15}}>
                {titile}
            </Text>
            <Text style={{ ...dis,marginTop:10 }}>
               {discriprion}
            </Text>
        </View>
    )
}

export default Vector

const styles = StyleSheet.create({})