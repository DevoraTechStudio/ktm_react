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
import Header from '../componets/header';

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
      // setRoute(remainingGeoJSON);
    } else {
      // console.log('Bike has reached the end of the route');
      // clearInterval(intervalId);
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
        
        <Header title={'Map View'} name={"Arrive at Stop"} 
        edit 
        onPress={()=>navigation.navigate('ProofDelivery')}
        // onPress={()=>setModalVisible(true)}
        
        back/>
        {/* <View
          style={{
            flexDirection: 'row',
            // marginTop: Platform.OS == 'android' && 20 ,
            marginTop: Platform.OS == 'android' ? 48 : 15,
            marginHorizontal: 24,
            alignItems: 'center',
            justifyContent: 'center', marginBottom: 20
          }}>
          <TouchableOpacity style={{ position: 'absolute', left: 0 }} onPress={() => navigation.openDrawer()}>
            <Image
              source={IMAGES.menu}
              style={{ height: 30, width: 30, alignSelf: 'center', alignItems: 'center', transform: [{ rotate: '180deg' }], }}
            /></TouchableOpacity>
           
          {/* <Image source={IMAGES.logo} style={{ height: 45, width: 45, position: 'absolute', right: 0 }} /> */}
          {/* <Text
            style={{
              fontSize: 16,
              fontFamily: SemiBold,
              color: Colors.black,
            }}>
            Map View
          </Text>

        </View> */} 
        {/* <TouchableOpacity
            onPress={() =>setModalVisible(true)}
            style={[styles.closeButton,{top:150,zIndex:30,backgroundColor:Colors.primary}]}
          >
            <Image source={IMAGES.temp} style={{height:20,width:20}} tintColor={Colors.white} />
          </TouchableOpacity> */}
        <View style={styles.container}>
          <MapboxGL.MapView style={styles.map} styleURL="mapbox://styles/mapbox/outdoors-v12" >
            <MapboxGL.Camera zoomLevel={15} centerCoordinate={startCoordinate} />
            {/* <MapboxGL.MarkerView
                  id="endMarker"
                  coordinate={endCoordinate}
                >
                  <View>
                    <Image source={IMAGES.location3} style={{ height: 60, width: 60 }} />
                  </View>
                </MapboxGL.MarkerView> */}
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
                  iconSize: 0.3,
                }}
              />
            </MapboxGL.Animated.ShapeSource>
          </MapboxGL.MapView>
          <View
            style={{
              // flexDirection: 'row',
              backgroundColor: Colors.white,
              position: 'absolute',
              bottom: RFValue(60),
              paddingHorizontal: 24,
              paddingVertical: 10,
              width: '85%', alignSelf: 'center', borderRadius: 10
            }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: SemiBold,
                color: Colors.primary,
                paddingBottom: 12,
                marginTop:10
              }}
            >
             #001456SDER
            </Text>
            <View style={{ position: 'absolute',right:110, top: 15, backgroundColor: '#E5E5FF', paddingVertical: 10, borderRadius: 5, paddingHorizontal: 15}}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: SemiBold,
                  color: '#0000FF',
                }}
              >
                50°C
              </Text>
            </View>
            <View style={{ position: 'absolute', right: 20, top: 15, backgroundColor: '#FFF6E5', paddingVertical: 10, borderRadius: 5, paddingHorizontal: 15}}>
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
            <View style={{marginTop:15}}>
            <View style={{ flexDirection: 'row' }}>
            <Image source={IMAGES.round} tintColor={Colors.roundblue} style={{ height: 20, width: 20 }} />
            <Text style={{ fontSize: 14, fontFamily: Regular, color: Colors.black,paddingLeft: 13 ,alignSelf:'center'}}>8H92+XHW, Beni 33200, Nepal</Text>
            </View>
            <View>
              <Image style={{height:22,width:15,left:2.5,top:5}} tintColor={Colors.black} source={IMAGES.arrow}/>
            </View>
            <View style={{ flexDirection: 'row',marginTop:10 }}>
            <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
            <Text style={{ fontSize: 14, fontFamily: Regular, color: Colors.black,paddingLeft: 13 }}>8GFV+6C, Beni 33200, Nepal</Text>
            </View>
            <View>
              <Image style={{height:22,width:15,left:2.5,top:5}} tintColor={Colors.black} source={IMAGES.arrow}/>
            </View>
            <View style={{ flexDirection: 'row',marginTop:10 }}>
            <Image source={IMAGES.round} style={{ height: 20, width: 20 }} />
            <Text style={{ fontSize: 14, fontFamily: Regular, color: Colors.black,paddingLeft: 13 }}>8GFV+6C, Beni 33200, Nepal</Text>
            </View>
            </View>
          </View>
          <View style={{ position: 'absolute', bottom: RFValue(10), alignSelf: 'center', flexDirection: 'row', marginHorizontal: 24 }}>
            <CustomButton onPress={() => navigation.navigate("NextStop")} title={'Next Stop'} width={widthPercentageToDP('35')} backgroundColor={Colors.white} color={Colors.primary} />
            <CustomButton onPress={() => navigation.navigate("Details")} title={'Trip Details'} width={widthPercentageToDP('35')} />
          </View>
        </View>
        <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitle}>Update Temperature</Text>


            <Text
              style={{
                fontSize: 14,
                color: Colors.black,
                fontFamily: Medium,
                marginTop: 20
              }}
            >
              Shipment Temperature
            </Text>
            <TouchableOpacity
            onPress={() =>setModalVisible(false)}
            style={styles.closeButton}
          >
            <Image source={IMAGES.close} style={{height:20,width:20}} />
          </TouchableOpacity>
            <View style={{ backgroundColor: Colors.bluegray, backgroundColor: '#E6EFF7', borderRadius: 7, marginTop: RFValue(5) }}>
              <View style={{  paddingVertical:Platform.OS=='ios'&& RFValue(10), borderWidth: 1, borderColor: Colors.gray1, borderRadius: 7, backgroundColor: '#FAFBFE', paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' }}>

                <Image
                  source={IMAGES.temp}
                  style={{ height: 20, width: 20 }}
                />
                <TextInput placeholderTextColor={'#68778A'} style={{ fontFamily: Medium, color: Colors.bluegray, fontSize: 14, left: 5, paddingRight: 20 ,width:'85%'}} placeholder='Enter Temperature' />
              </View>
              <View style={{ paddingVertical: RFValue(12), backgroundColor: '#E6EFF7', borderRadius: 7, paddingHorizontal: 20 }}>
                <Text style={{ fontFamily: Regular, color: Colors.primary, fontSize: 13, }}>Note: Every 3 Hours Update Temperature</Text>
              </View>
            </View>
            <View style={{ marginTop: 30, alignSelf: 'center' }}>
              <CustomButton onPress={() =>{ navigation.goBack(),setModalVisible(false)}} title={'Update'} width={widthPercentageToDP('68')} />
            </View>
          </View>

        </Modal>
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
    top:20
  },
});

export default Mapview;
