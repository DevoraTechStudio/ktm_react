import { Image, Platform, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium, SemiBold } from '../constant/styles';
import { useNavigation } from '@react-navigation/native';
// import MapView from 'react-native-maps';
// import Mapbox from '@rnmapbox/maps';
// import MapboxGL from '@rnmapbox/maps';
// MapboxGL.setAccessToken('pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ');
// MapboxGL.setConnected(true);
// MapboxGL.setTelemetryEnabled(false);
// MapboxGL.setWellKnownTileServer('Mapbox');
const MapViewScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <View
        style={{
          flexDirection: 'row',
          marginTop: Platform.OS == 'android' ? 10:15,
          marginHorizontal: 24,
          alignItems: 'center',
          justifyContent:'center'
        }}>
        <TouchableOpacity style={{ position: 'absolute', left: 0 }} onPress={() => navigation.openDrawer()}>
          <Image
            source={IMAGES.menu}
            style={{ height: 30, width: 30, alignSelf: 'center',alignItems:'center', transform: [{ rotate: '180deg' }], }}
          /></TouchableOpacity>
        <Image source={IMAGES.logo} style={{ height: 55, width: 55, position: 'absolute', right: 0 }} />
        <Text
          style={{
            fontSize: 16,
            fontFamily: SemiBold,
            color: Colors.black,
          }}>
          Kathmandu Logistics
        </Text>

      </View>
      {/* <MapboxGL.MapView style={styles.map} /> */}
      {/* <MapView
       style={{height:'100%',width:'100%'}}
       region={{
         latitude: 37.78825,
         longitude: -122.4324,
         latitudeDelta: 0.015,
         longitudeDelta: 0.0121,
       }}
     /> */}
      {/* <Image style={{ height: '100%', width: '100%' }} source={IMAGES.map}></Image> */}
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: Colors.white,
          position: 'absolute',
          bottom: 20,
          paddingHorizontal: 24,
          paddingVertical: 10,
          width: '85%', alignSelf: 'center', borderRadius: 10, borderWidth: 1
        }}>
        <Image source={IMAGES.traking} style={{ height: 119, width: 15 }} />
        <View style={{ paddingLeft: 13 }}>
          <Text style={{ fontSize: 14, fontFamily: SemiBold, color: Colors.black }}>Kentucky, USA</Text>
          <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.textGray, marginTop: 4 }}>324, Eldon MO United States</Text>
          <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.primary, marginTop: 5 }}>10 hr 54 min<Text style={{ color: Colors.textGray }}> (658) km</Text></Text>
          <Text style={{ fontSize: 14, fontFamily: SemiBold, color: Colors.black, marginTop: 5 }}>Kentucky, USA</Text>
          <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.textGray, marginTop: 4 }}>35 Golf Course Rd, Eldon, MO 65026,United States</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MapViewScreen;

const styles = StyleSheet.create({
  map: {
    flex: 1
  }
});



// import React from 'react';
// import { StyleSheet, View } from 'react-native';
// // import Mapbox from '@rnmapbox/maps';

// // Mapbox.setAccessToken('pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ');

// const Home = () => {
//   return (
//     <View style={styles.page}>
//       <View style={styles.container}>
//       {/* dgteh
//         <Mapbox.MapView style={styles.map} />
//         et */}
//       </View>
//     </View>
//   );
// }

// export default Home;

// const styles = StyleSheet.create({
//   page: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   container: {
//     height: 300,
//     width: 300,
//   },
//   map: {
//     flex: 1
//   }
// });