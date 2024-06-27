// import { Image, Platform, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import React from 'react';
// import { Colors } from '../constant/colors';
// import { IMAGES } from '../constant/images';
// import { Medium, SemiBold } from '../constant/styles';
// import { useNavigation } from '@react-navigation/native';
// import MapboxGL from '@rnmapbox/maps';
// // import MapView from 'react-native-maps';
// // import Mapbox from '@rnmapbox/maps';
// // import MapboxGL from '@rnmapbox/maps';
// // MapboxGL.setAccessToken('pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ');
// // MapboxGL.setConnected(true);
// // MapboxGL.setTelemetryEnabled(false);
// // MapboxGL.setWellKnownTileServer('Mapbox');

// const accessToken = 'pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ';
// MapboxGL.setAccessToken(accessToken);

// const MapViewScreen = () => {
//   const navigation = useNavigation();
//   const startCoordinate = [72.831062, 21.229244];
//   const endCoordinate = [72.884964, 21.243111];

//   const [route, setRoute] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [bikePosition, setBikePosition] = useState(startCoordinate);
//   const [steps, setSteps] = useState([]);
//   const [currentStep, setCurrentStep] = useState(0);
//   const [traveledRoute, setTraveledRoute] = useState(null);

//   useEffect(() => {
//     const fetchRoute = async () => {
//       try {
//         const response = await axios.get(
//           `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoordinate.join(',')};${endCoordinate.join(',')}?geometries=geojson&access_token=${accessToken}`
//         );
//         const routeData = response.data.routes[0].geometry;
//         const routeGeoJSON = {
//           type: 'FeatureCollection',
//           features: [
//             {
//               type: 'Feature',
//               geometry: routeData,
//             },
//           ],
//         };
//         setRoute(routeGeoJSON);
//         setSteps(routeData.coordinates);
//       } catch (error) {
//         console.error('Error fetching route:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRoute();
//   }, []);

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#0000ff" />
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//       <View
//         style={{
//           flexDirection: 'row',
//           marginTop: Platform.OS == 'android' ? 10:15,
//           marginHorizontal: 24,
//           alignItems: 'center',
//           justifyContent:'center'
//         }}>
//         <TouchableOpacity style={{ position: 'absolute', left: 0 }} onPress={() => navigation.openDrawer()}>
//           <Image
//             source={IMAGES.menu}
//             style={{ height: 30, width: 30, alignSelf: 'center',alignItems:'center', transform: [{ rotate: '180deg' }], }}
//           /></TouchableOpacity>
//         <Image source={IMAGES.logo} style={{ height: 55, width: 55, position: 'absolute', right: 0 }} />
//         <Text
//           style={{
//             fontSize: 16,
//             fontFamily: SemiBold,
//             color: Colors.black,
//           }}>
//          Map View
//         </Text>

//       </View>
//       {/* <MapboxGL.MapView style={styles.map} /> */}
//       {/* <MapView
//        style={{height:'100%',width:'100%'}}
//        region={{
//          latitude: 37.78825,
//          longitude: -122.4324,
//          latitudeDelta: 0.015,
//          longitudeDelta: 0.0121,
//        }}
//      /> */}
//       {/* <Image style={{ height: '100%', width: '100%' }} source={IMAGES.map}></Image> */}
//       <View style={{ flex:1 }}>
//           <MapboxGL.MapView style={{flex:1}} styleURL="mapbox://styles/mapbox/outdoors-v12" zoomLevel={25}>
//             <MapboxGL.Camera zoomLevel={11} centerCoordinate={startCoordinate} />

//             <MapboxGL.PointAnnotation id="startMarker" coordinate={startCoordinate}>
//               <View style={styles.annotationContainer}>
//                 <View style={styles.annotationFill} />
//               </View>
//             </MapboxGL.PointAnnotation>

//             <MapboxGL.PointAnnotation id="endMarker" coordinate={endCoordinate}>
//               <View style={styles.annotationContainer}>
//                 <View style={[styles.annotationFill, { backgroundColor: 'red' }]} />
//               </View>
//             </MapboxGL.PointAnnotation>

//             {traveledRoute && (
//               <MapboxGL.ShapeSource id="traveledRouteSource" shape={traveledRoute}>
//                 <MapboxGL.LineLayer
//                   id="traveledRouteLine"
//                   style={{
//                     lineColor: 'gray',
//                     lineWidth: 5,
//                   }}
//                 />
//               </MapboxGL.ShapeSource>
//             )}

//             {route && (
//               <MapboxGL.ShapeSource id="routeSource" shape={route}>
//                 <MapboxGL.LineLayer
//                   id="routeLine"
//                   style={{
//                     lineColor: Colors.primary, // Changed line color to red
//                     lineWidth: 5,
//                   }}
//                 />
//               </MapboxGL.ShapeSource>
//             )}

//             <MapboxGL.Images images={{ bike: require('../assets/image/Vehicle.png') }} />

//             <MapboxGL.Animated.ShapeSource
//               id="bikeSource"
//               shape={{
//                 type: 'Feature',
//                 geometry: {
//                   type: 'Point',
//                   coordinates: bikePosition,
//                 },
//               }}
//             >
//               <MapboxGL.SymbolLayer
//                 id="bikeIcon"
//                 style={{
//                   iconImage: 'bike',
//                   iconSize: 0.1,
//                 }}
//               />
//             </MapboxGL.Animated.ShapeSource>
//           </MapboxGL.MapView>
//         </View>
//       {/* <View
//         style={{
//           flexDirection: 'row',
//           backgroundColor: Colors.white,
//           position: 'absolute',
//           bottom: 20,
//           paddingHorizontal: 24,
//           paddingVertical: 10,
//           width: '85%', alignSelf: 'center', borderRadius: 10, borderWidth: 1
//         }}>
//         <Image source={IMAGES.traking} style={{ height: 119, width: 15 }} />
//         <View style={{ paddingLeft: 13 }}>
//           <Text style={{ fontSize: 14, fontFamily: SemiBold, color: Colors.black }}>Kentucky, USA</Text>
//           <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.textGray, marginTop: 4 }}>324, Eldon MO United States</Text>
//           <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.primary, marginTop: 5 }}>10 hr 54 min<Text style={{ color: Colors.textGray }}> (658) km</Text></Text>
//           <Text style={{ fontSize: 14, fontFamily: SemiBold, color: Colors.black, marginTop: 5 }}>Kentucky, USA</Text>
//           <Text style={{ fontSize: 14, fontFamily: Medium, color: Colors.textGray, marginTop: 4 }}>35 Golf Course Rd, Eldon, MO 65026,United States</Text>
//         </View>
//       </View> */}
//     </SafeAreaView>
//   );
// };

// export default MapViewScreen;

// const styles = StyleSheet.create({
//   map: {
//     flex: 1
//   }
// });



// // import React from 'react';
// // import { StyleSheet, View } from 'react-native';
// // // import Mapbox from '@rnmapbox/maps';

// // // Mapbox.setAccessToken('pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ');

// // const Home = () => {
// //   return (
// //     <View style={styles.page}>
// //       <View style={styles.container}>
// //       {/* dgteh
// //         <Mapbox.MapView style={styles.map} />
// //         et */}
// //       </View>
// //     </View>
// //   );
// // }

// // export default Home;

// // const styles = StyleSheet.create({
// //   page: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   container: {
// //     height: 300,
// //     width: 300,
// //   },
// //   map: {
// //     flex: 1
// //   }
// // });
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator, StatusBar, SafeAreaView, TouchableOpacity, Image, Text } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import axios from 'axios';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium, SemiBold } from '../constant/styles';
// import Header from '../components/Header';

const accessToken = 'pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ';
MapboxGL.setAccessToken(accessToken);

const Home = ({navigation}) => {
  const startCoordinate = [72.831062, 21.229244];
  const endCoordinate = [72.884964, 21.243111];

  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bikePosition, setBikePosition] = useState(startCoordinate);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [traveledRoute, setTraveledRoute] = useState(null);

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await axios.get(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoordinate.join(',')};${endCoordinate.join(',')}?geometries=geojson&access_token=${accessToken}`
        );
        const routeData = response.data.routes[0].geometry;
        const routeGeoJSON = {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: routeData,
            },
          ],
        };
        setRoute(routeGeoJSON);
        setSteps(routeData.coordinates);
      } catch (error) {
        console.error('Error fetching route:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoute();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      moveBike();
    }, 1000); // Move bike every second

    return () => clearInterval(interval); // Clean up interval on component unmount
  }, [currentStep, steps]);

  const moveBike = () => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setBikePosition(steps[nextStep]);

      // Create traveled route
      const traveledCoordinates = steps.slice(0, nextStep + 1);
      const traveledGeoJSON = {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: traveledCoordinates,
            },
          },
        ],
      };
      setTraveledRoute(traveledGeoJSON);

      // Update remaining route
      const remainingCoordinates = steps.slice(nextStep);
      const remainingGeoJSON = {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: remainingCoordinates,
            },
          },
        ],
      };
      setRoute(remainingGeoJSON);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        {/* <Header title={'Tracking'} /> */}
         <View
        style={{
          flexDirection: 'row',
          marginTop: Platform.OS == 'android' ? 10:15,
          marginHorizontal: 24,
          alignItems: 'center',
          justifyContent:'center',marginBottom:20
        }}>
        <TouchableOpacity style={{ position: 'absolute', left: 0 }} onPress={() => navigation.openDrawer()}>
          <Image
            source={IMAGES.menu}
            style={{ height: 30, width: 30, alignSelf: 'center',alignItems:'center', transform: [{ rotate: '180deg' }], }}
          /></TouchableOpacity>
        <Image source={IMAGES.logo} style={{ height: 45, width: 45, position: 'absolute', right: 0 }} />
        <Text
          style={{
            fontSize: 16,
            fontFamily: SemiBold,
            color: Colors.black,
          }}>
         Map View
        </Text>

      </View>
        <View style={styles.container}>
          <MapboxGL.MapView style={styles.map} styleURL="mapbox://styles/mapbox/outdoors-v12" >
            <MapboxGL.Camera zoomLevel={15} centerCoordinate={startCoordinate} />

            <MapboxGL.PointAnnotation id="startMarker" coordinate={startCoordinate}>
              <View style={styles.annotationContainer}>
                <View style={styles.annotationFill} />
              </View>
            </MapboxGL.PointAnnotation>

            <MapboxGL.PointAnnotation id="endMarker" coordinate={endCoordinate}>
              <View style={styles.annotationContainer}>
                <View style={[styles.annotationFill, { backgroundColor: 'red' }]} />
              </View>
            </MapboxGL.PointAnnotation>

            {traveledRoute && (
              <MapboxGL.ShapeSource id="traveledRouteSource" shape={traveledRoute}>
                <MapboxGL.LineLayer
                  id="traveledRouteLine"
                  style={{
                    lineColor: 'gray',
                    lineWidth: 5,
                  }}
                />
              </MapboxGL.ShapeSource>
            )}

            {route && (
              <MapboxGL.ShapeSource id="routeSource" shape={route}>
                <MapboxGL.LineLayer
                  id="routeLine"
                  style={{
                    lineColor: Colors.primary, // Changed line color to red
                    lineWidth: 5,
                  }}
                />
              </MapboxGL.ShapeSource>
            )}

            <MapboxGL.Images images={{ bike:IMAGES.truck1}}  />

            <MapboxGL.Animated.ShapeSource
              id="bikeSource"
              shape={{
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: bikePosition,
                },
              }}
            >
              <MapboxGL.SymbolLayer
                id="bikeIcon"
                style={{
                  iconImage: 'bike',
                  iconSize: 0.3,
                }}
              />
            </MapboxGL.Animated.ShapeSource>
          </MapboxGL.MapView>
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
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  annotationContainer: {
    width: 30,
    height: 30,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  annotationFill: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: Colors.primary,
    // transform: [{ scale: 0.6 }],
  },
});

export default Home;
