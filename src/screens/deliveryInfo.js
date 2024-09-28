import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator, StatusBar, SafeAreaView, TouchableOpacity, Image, Text, Platform, TextInput } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import axios from 'axios';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium, Regular, SemiBold } from '../constant/styles';
import CustomButton from '../componets/button';
import { RFValue } from 'react-native-responsive-fontsize';
import { widthPercentageToDP } from 'react-native-responsive-screen';
// import Header from '../components/Header';
import Modal from 'react-native-modal';

const accessToken = 'pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ';
MapboxGL.setAccessToken(accessToken);

const DeliveryInfo = ({ navigation, route }) => {
  const { itemData } = route.params;
  // const startCoordinate = [itemData.stops[0].longitude, itemData.stops[0].latitude];
  // const endCoordinate = [itemData.stops[itemData.stops.length - 1].longitude, itemData.stops[itemData.stops.length - 1].latitude];

  // console.log('Start Coordinate:', startCoordinate);
  // console.log('End Coordinate:', endCoordinate);


  const [isModalVisible, setModalVisible] = useState(false);
  const [routee, setRoutee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bikePosition, setBikePosition] = useState(endCoordinate);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [traveledRoute, setTraveledRoute] = useState(null);
  const [intervalId, setIntervalId] = useState(null);
  const [startCoordinate, setStartCoordinate] = useState([itemData.stops[0].longitude, itemData.stops[0].latitude]);
  const [endCoordinate, setEndCoordinate] = useState([itemData.stops[itemData.stops.length - 1].longitude, itemData.stops[itemData.stops.length - 1].latitude]);
  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await axios.get(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoordinate.join(
            ","
          )};${endCoordinate.join(
            ","
          )}?geometries=geojson&access_token=${accessToken}`
        );
        // const response = await axios.get(
        //   `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoordinate.join(',')};${endCoordinate.join(',')}?geometries=geojson&access_token=${accessToken}`
        // );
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
        setRoutee(routeGeoJSON);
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
    if (itemData) {
      const startCoord = [
        parseFloat(itemData.stops[0].longitude),
        parseFloat(itemData.stops[0].latitude),
      ];
      // const endCoord = [
      //   parseFloat(item.stops[1].longitude),
      //   parseFloat(item.stops[1].latitude),
      // ];
      const endCoord = [
        parseFloat(itemData.stops[itemData.stops.length - 1].longitude),
        parseFloat(itemData.stops[itemData.stops.length - 1].latitude),
      ];
      const waypoints = itemData.stops
        .slice(1, -1)
        .map((stop) => [parseFloat(stop.longitude), parseFloat(stop.latitude)]);

      setStartCoordinate(startCoord);
      setEndCoordinate(endCoord);
      console.log(endCoord, "-----------> endCoord");
      setBikePosition(endCoord);
      // Calculate estimated delivery time
      // calculateDeliveryTime(startCoord, endCoord);
      // fetchRoute(startCoord, endCoord);
      // // setCheckpoints(item.stops.map(stop => [parseFloat(stop.longitude), parseFloat(stop.latitude)]));
      fetchRoute(startCoord, endCoord, waypoints);
      // setCheckpoints(
      //   itemData.stops.map((stop) => [
      //     parseFloat(stop.longitude),
      //     parseFloat(stop.latitude),
      //   ])
      // );
    }
  }, [itemData]);
  const fetchRoute = async (startCoord, endCoord, waypoints) => {
    try {
      // Ensure that start, end, and waypoints are correctly formatted as strings
      const startString = startCoord.join(",");
      const endString = endCoord.join(",");
      const waypointsString = waypoints
        .map((coord) => coord.join(","))
        .join(";");

      // Construct the full coordinate string for the API request
      const coordinatesString = [startString, waypointsString, endString]
        .filter(Boolean)
        .join(";");

      // Log the coordinates string to verify
      console.log("Coordinates String for API:", coordinatesString);

      const response = await axios.get(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${coordinatesString}?geometries=geojson&access_token=${accessToken}`
      );

      const routeData = response.data.routes[0]?.geometry;

      if (routeData) {
        setRoutee({
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: routeData,
            },
          ],
        });
      } else {
        console.error("No route found.");
      }
    } catch (error) {
      console.error("Error fetching route:", error);
    } finally {
      setLoading(false);
    }
  };
  // useEffect(() => {
  //   const id = setInterval(() => {
  //     try {
  //       moveBike();
  //     } catch (error) {
  //       console.error('Error moving bike:', error);
  //     }
  //   }, 1000); // Move bike every second

  //   setIntervalId(id);

  //   return () => clearInterval(id); // Clean up interval on component unmount
  // }, [currentStep, steps]);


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

        <View style={styles.container}>
          <MapboxGL.MapView style={styles.map} styleURL="mapbox://styles/mapbox/outdoors-v12" >
            <MapboxGL.Camera zoomLevel={15} centerCoordinate={startCoordinate} />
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
            {itemData.stops.map((stop, index) => (
              index < itemData.stops.length - 1 && ( // Check if it's not the last index
                <MapboxGL.MarkerView
                  key={index}
                  coordinate={[
                    parseFloat(stop.longitude),
                    parseFloat(stop.latitude),
                  ]}
                >
                  <View>
                    <Image
                      source={IMAGES.location3} // Customize this image according to your design
                      style={{ height: 30, width: 30 }}
                    />
                  </View>
                </MapboxGL.MarkerView>
              )
            ))}

            {routee && (
              <MapboxGL.ShapeSource id="routeSource" shape={routee}>
                <MapboxGL.LineLayer
                  id="routeLine"
                  style={{
                    lineColor: Colors.primary, // Changed line color to red
                    lineWidth: 5,
                  }}
                />
              </MapboxGL.ShapeSource>
            )}

            <MapboxGL.Images images={{ bike: IMAGES.truck1 }} />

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
                  iconSize: 0.2,
                }}
              />
            </MapboxGL.Animated.ShapeSource>
          </MapboxGL.MapView>
          {/* <View
            style={{
              // flexDirection: 'row',
              backgroundColor: Colors.white,
              position: 'absolute',
              bottom: 0,
              paddingHorizontal: 24,
              paddingVertical: 10,
              width: '100%',
              // alignSelf: 'center', 
              // borderRadius: 10, 
              // borderWidth: 1,
              margin: 0,
              flex: 1,
              // borderTopWidth:1,
              borderTopRightRadius: 15,
              borderTopLeftRadius: 15
            }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.black,
                marginTop: 10
                // paddingBottom: 12
              }}
            >
              TQL
            </Text>
            <Text
              style={{
                fontSize: 15,
                fontFamily: Medium,
                color: Colors.primary,
                marginTop: 5
                // paddingBottom: 12
              }}
            >
              #007237AERF
            </Text>
            <View style={{ position: 'absolute', right: 20, top: 15, backgroundColor: '#FFF6E5', paddingVertical: 5, borderRadius: 5, paddingHorizontal: 10 }}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: SemiBold,
                  color: '#FFA500',
                }}
              >
                En Route
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 9 }}>
              <Image tintColor={Colors.roundblue} source={IMAGES.round} style={{ height: 20, width: 20 }} />
              <Text style={{ fontSize: 13, fontFamily: Medium, color: Colors.black, paddingLeft: 10 }}>
                8HF8+78C, Jyamrukkot 33200, Nepal
              </Text>
            </View>
            <View>
              <Image style={{height:22,width:15,left:2.5,top:5}} tintColor={Colors.black} source={IMAGES.arrow}/>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
              <Image tintColor={Colors.locationgreen} source={IMAGES.round} style={{ height: 20, width: 20 }} />
              <Text style={{ fontSize: 13, fontFamily: Medium, color: Colors.black, paddingLeft: 10 }}>
                8GFV+6C, Beni 33200, Nepal
              </Text>
            </View>
            <View style={styles.view}>
          <Text style={styles.txt1}>Trip Date</Text>
          <Text style={styles.txt}>July 8 - July 10</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.txt1}>Distance</Text>
          <Text style={styles.txt}>836 Miles</Text>
        </View>
        <View style={[styles.view,{borderBottomWidth:0}]}>
          <Text style={styles.txt1}>Manger Name</Text>
          <Text style={styles.txt}>Luke Michael</Text>
        </View>
        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.messageButton}>
              <Text style={styles.messageText}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.callButton}>
              <Text style={styles.callText}>Call</Text>
            </TouchableOpacity>
          
        </View>
          </View> */}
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
  modalContent: {
    backgroundColor: Colors.white,
    // padding: 20,
    borderRadius: 10,
    // alignItems: 'center',
    marginHorizontal: 5, paddingVertical: 15, paddingHorizontal: 15,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 10,
    // textAlign: 'center',
    // marginTop: 5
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


  closeButton: {
    position: "absolute",
    right: 20,
    borderWidth: 1,
    borderRadius: 7,
    borderColor: Colors.primary,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    top: 20
  },
  txt1: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.gray7,
  },
  view: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: Colors.border,
    paddingBottom: 10,
    // backgroundColor:'red'
  },
  txt: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //  marginHorizontal:20,
    marginTop: 20
  },
  messageButton: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 50,
    borderWidth: 1,
    borderColor: Colors.border,

  },
  messageText: {
    color: Colors.primary,
    fontSize: 15,
    fontFamily: SemiBold,

  },
  callButton: {
    backgroundColor: Colors.primary,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 50,
  },
  callText: {
    color: Colors.white,
    fontSize: 15,
    fontFamily: SemiBold,
  },
});

export default DeliveryInfo;
