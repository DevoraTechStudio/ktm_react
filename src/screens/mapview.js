import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ActivityIndicator, StatusBar, SafeAreaView, TouchableOpacity, Image, Text, Platform, TextInput, PermissionsAndroid, Alert } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import axios from 'axios';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium, Regular, SemiBold } from '../constant/styles';
import CustomButton from '../componets/button';
import { RFValue } from 'react-native-responsive-fontsize';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import Modal from 'react-native-modal';
import Header from '../componets/header';
import Geolocation from '@react-native-community/geolocation';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';


const accessToken = 'pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ';
MapboxGL.setAccessToken(accessToken);

const Mapview = ({ navigation }) => {
  const startCoordinate = [72.831062, 21.229244];
  const endCoordinate = [72.884964, 21.243111];
  const [isModalVisible, setModalVisible] = useState(false);
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bikePosition, setBikePosition] = useState(startCoordinate);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [traveledRoute, setTraveledRoute] = useState(null);
  const [intervalId, setIntervalId] = useState(null);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const requestPermissions = async () => {
      if (Platform.OS === 'android') {
        try {
          const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
          if (result === PermissionsAndroid.RESULTS.GRANTED) {
            getLocation();
          } else {
            console.log('Location permission denied');
          }
        } catch (error) {
          console.error('Permission error:', error);
        }
      } else {
        getLocation();
      }
    };
    requestPermissions();
  }, []);

  const getLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        console.log('Position:', position);
        console.log("Current Position:", position.coords.latitude);
        console.log("Current Position:", position.coords.longitude);
        setLocation(position.coords);
      },
      (error) => {
        console.log('Error:', error.code, error.message);
      },
      // {
      //   enableHighAccuracy: true,
      //   timeout: 15000,
      //   maximumAge: 10000,
      // }
    );
  };

  // const RequestLocationPermission = async () => {
  //   if (Platform.OS === 'ios') {
  //     const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
  //     return result === RESULTS.GRANTED;
  //   } else if (Platform.OS === 'android') {
  //     const granted = await PermissionsAndroid.request(
  //       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  //       {
  //         title: 'Location Permission',
  //         message: 'We need your location to provide better services.',
  //         buttonNeutral: 'Ask Me Later',
  //         buttonNegative: 'Cancel',
  //         buttonPositive: 'OK',
  //       }
  //     );
  //     return granted === PermissionsAndroid.RESULTS.GRANTED;
  //   }
  //   return false;
  // };
  // useEffect(() => {
  //   (async () => {
  //     console.log("Current Position:wegerg");
  //     const hasLocationPermission = await RequestLocationPermission();
  //     if (hasLocationPermission) {
  //       Geolocation.getCurrentPosition(
  //         (position) => {
  //           console.log("Current Position:", position.coords.latitude);
  //           console.log("Current Position:", position.longitude);
  //         },
  //         // (error) => {
  //         //   Alert.alert('Error', JSON.stringify(error));
  //         //   console.log("?????",error);
  //         // },
  //         { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  //       );
  //     } else {
  //       Alert.alert('Permission Denied', 'Location permission is not granted');
  //     }
  //   })();
  // }, []);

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
    if (steps.length === 0) return;

    const id = setInterval(() => {
      try {
        moveBike();
      } catch (error) {
        console.error('Error moving bike:', error);
      }
    }, 1000); // Move bike every second

    setIntervalId(id);

    return () => clearInterval(id); // Clean up interval on component unmount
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
    } else {
      clearInterval(intervalId);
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
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      <Header title={'Map View'} name={"Arrive at Stop"} 
        edit 
        onPress={() => navigation.navigate('ProofDelivery')}
        back/>
      
      <View style={styles.container}>
        <MapboxGL.MapView style={styles.map} styleURL="mapbox://styles/mapbox/outdoors-v12">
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

          {route && (
            <MapboxGL.ShapeSource id="routeSource" shape={route}>
              <MapboxGL.LineLayer
                id="routeLine"
                style={{
                  lineColor: Colors.primary,
                  lineWidth: 5,
                }}
              />
            </MapboxGL.ShapeSource>
          )}

          <MapboxGL.Images images={{ bike: IMAGES.truck1 }} />

          <MapboxGL.ShapeSource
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
          </MapboxGL.ShapeSource>
        </MapboxGL.MapView>
        
        <View style={styles.infoContainer}>
          <Text style={styles.trackingNumber}>#001456SDER</Text>
          <View style={styles.tempInfo}>
            <Text style={styles.tempText}>50°C</Text>
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusText}>En Route</Text>
          </View>
          <View style={styles.routeDetails}>
            <View style={styles.routeDetailRow}>
              <Image source={IMAGES.round} tintColor={Colors.roundblue} style={styles.icon} />
              <Text style={styles.routeDetailText}>8H92+XHW, Beni 33200, Nepal</Text>
            </View>
            <Image style={styles.arrow} tintColor={Colors.black} source={IMAGES.arrow} />
            <View style={styles.routeDetailRow}>
              <Image source={IMAGES.round} style={styles.icon} />
              <Text style={styles.routeDetailText}>8GFV+6C, Beni 33200, Nepal</Text>
            </View>
            <Image style={styles.arrow} tintColor={Colors.black} source={IMAGES.arrow} />
            <View style={styles.routeDetailRow}>
              <Image source={IMAGES.round} style={styles.icon} />
              <Text style={styles.routeDetailText}>8GFV+6C, Beni 33200, Nepal</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.buttonContainer}>
          <CustomButton onPress={() => navigation.navigate("NextStop")} title={'Next Stop'} width={widthPercentageToDP('35')} backgroundColor={Colors.white} color={Colors.primary} />
          <CustomButton onPress={() => navigation.navigate("Details")} title={'Trip Details'} width={widthPercentageToDP('35')} />
        </View>
      </View>
      
      <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Update Temperature</Text>
          <Text style={styles.modalSubtitle}>Shipment Temperature</Text>
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.closeButton}
          >
            <Image source={IMAGES.close} style={styles.closeButtonImage} />
          </TouchableOpacity>
          <View style={styles.modalInputContainer}>
            <View style={styles.modalInput}>
              <Image source={IMAGES.temp} style={styles.tempIcon} />
              <TextInput placeholderTextColor={'#68778A'} style={styles.tempInput} placeholder='Enter Temperature' />
            </View>
            <View style={styles.modalNoteContainer}>
              <Text style={styles.modalNote}>Note: Every 3 Hours Update Temperature</Text>
            </View>
          </View>
          <View style={styles.updateButtonContainer}>
            <CustomButton onPress={() => { navigation.goBack(), setModalVisible(false) }} title={'Update'} width={widthPercentageToDP('68')} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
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
  infoContainer: {
    backgroundColor: Colors.white,
    position: 'absolute',
    bottom: RFValue(60),
    paddingHorizontal: 24,
    paddingVertical: 10,
    width: '85%',
    alignSelf: 'center',
    borderRadius: 10,
  },
  trackingNumber: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.primary,
    paddingBottom: 12,
    marginTop: 10,
  },
  tempInfo: {
    position: 'absolute',
    right: 110,
    top: 15,
    backgroundColor: '#E5E5FF',
    paddingVertical: 10,
    borderRadius: 5,
    paddingHorizontal: 15,
  },
  tempText: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: '#0000FF',
  },
  statusInfo: {
    position: 'absolute',
    right: 20,
    top: 15,
    backgroundColor: '#FFF6E5',
    paddingVertical: 10,
    borderRadius: 5,
    paddingHorizontal: 15,
  },
  statusText: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: '#FFA500',
  },
  routeDetails: {
    marginTop: 15,
  },
  routeDetailRow: {
    flexDirection: 'row',
  },
  icon: {
    height: 20,
    width: 20,
  },
  arrow: {
    height: 22,
    width: 15,
    left: 2.5,
    top: 5,
  },
  routeDetailText: {
    fontSize: 14,
    fontFamily: Regular,
    color: Colors.black,
    paddingLeft: 13,
    alignSelf: 'center',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: RFValue(10),
    alignSelf: 'center',
    flexDirection: 'row',
    marginHorizontal: 24,
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginHorizontal: 5,
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: SemiBold,
    color: Colors.black,
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: Medium,
    marginTop: 20,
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
    top: 20,
  },
  closeButtonImage: {
    height: 20,
    width: 20,
  },
  modalInputContainer: {
    backgroundColor: '#E6EFF7',
    borderRadius: 7,
    marginTop: RFValue(5),
  },
  modalInput: {
    paddingVertical: Platform.OS === 'ios' ? RFValue(10) : 0,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 7,
    backgroundColor: '#FAFBFE',
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tempIcon: {
    height: 20,
    width: 20,
  },
  tempInput: {
    fontFamily: Medium,
    color: Colors.bluegray,
    fontSize: 14,
    left: 5,
    paddingRight: 20,
    width: '85%',
  },
  modalNoteContainer: {
    paddingVertical: RFValue(12),
    backgroundColor: '#E6EFF7',
    borderRadius: 7,
    paddingHorizontal: 20,
  },
  modalNote: {
    fontFamily: Regular,
    color: Colors.primary,
    fontSize: 13,
  },
  updateButtonContainer: {
    marginTop: 30,
    alignSelf: 'center',
  },
});

export default Mapview;
