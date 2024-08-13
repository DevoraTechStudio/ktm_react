import {
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
  } from 'react-native';
  import React, {useCallback, useEffect, useState} from 'react';
  import {Colors} from 'src/constatns/colors';
  import Header from '@components/header';
  import {Images} from 'src/constatns/images';
  import {RFValue} from 'react-native-responsive-fontsize';
  import {FONTS} from 'src/constatns/fonts';
  import {Medium, Regular} from 'src/constatns/style';
  import {useFocusEffect, useRoute} from '@react-navigation/native';
  import Geolocation from '@react-native-community/geolocation';
  import MapboxGL from '@rnmapbox/maps';
  import axios from 'axios';
  import {getRequestData} from 'src/api/requestData';
  import api from 'src/api/apicall';
  
  // import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
  const accessToken =
    'pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ';
  MapboxGL.setAccessToken(accessToken);
  const Tracking = ({navigation}) => {
    const routes = useRoute();
    const {order} = routes.params;
    const [route, setRoute] = useState(null);
    const [traveledRoute, setTraveledRoute] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [intervalId, setIntervalId] = useState(null);
    const [steps, setSteps] = useState([]);
    const [startCoordinate, setStartCoordinate] = useState([0, 0]);
    const [endCoordinate, setEndCoordinate] = useState([0, 0]);
    const [bikePosition, setBikePosition] = useState([0, 0]);
    const [deliveryTime, setDeliveryTime] = useState(null);
    const [watchId, setWatchId] = useState(null);
  
    useEffect(() => {
      if (order) {
        const startCoord = [
          parseFloat(order.warehouse_longitude),
          parseFloat(order.warehouse_latitude),
        ];
        const endCoord = [
          parseFloat(order.order_address_longitude),
          parseFloat(order.order_address_latitude),
        ];
        setStartCoordinate(startCoord);
        setEndCoordinate(endCoord);
        console.log(endCoord, '-----------> endCoord');
        setBikePosition(startCoord);
        // Calculate estimated delivery time
        calculateDeliveryTime(startCoord, endCoord);
        fetchRoute(startCoord, endCoord);
      }
    }, [order]);
    const calculateDeliveryTime = async (startCoord, endCoord) => {
      try {
        // Calculate distance using Mapbox Directions API
        const response = await axios.get(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoord.join(
            ',',
          )};${endCoord.join(',')}?access_token=${accessToken}`,
        );
        // if (response.data.routes.length === 0) {
        //   console.error('No route found.');
        //   return;
        // }
        const distance = response.data.routes[0].distance; // Distance in meters
        const averageSpeed = 30; // Assume average speed in km/hour (adjust as necessary)
        const travelTimeInSeconds = distance / ((averageSpeed * 1000) / 3600); // Convert distance to travel time in seconds
  
        // Format travel time for display
        const formattedTravelTime = formatTravelTime(travelTimeInSeconds);
        setDeliveryTime(formattedTravelTime);
      } catch (error) {
        console.error('Error calculating delivery time:', error);
      }
    };
  
    const formatTravelTime = seconds => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      return `${hours} hr ${minutes} min`;
    };
  
    const fetchRoute = async (startCoord, endCoord) => {
      try {
        const response = await axios.get(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoord.join(
            ',',
          )};${endCoord.join(
            ',',
          )}?geometries=geojson&access_token=${accessToken}`,
        );
        if (response.data.routes.length === 0) {
          console.error('No route found.');
          return;
        }
        const routeData = response.data.routes[0].geometry;
        setSteps(routeData.coordinates);
        setRoute({
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: routeData,
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching route:', error);
      }
    };
    useEffect(() => {
      const id = Geolocation.watchPosition(
        position => {
          const {latitude, longitude} = position.coords;
          setBikePosition([longitude, latitude]);
          console.log(
            [longitude, latitude],
            '--------------------> Driver position',
          );
          updateDriverLocation(longitude, latitude);
          updateTraveledRoute([longitude, latitude]);
        },
        error => {
          console.error('Error getting location:', error);
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 1,
          interval: 2000,
          fastestInterval: 1000,
        },
      );
      setWatchId(id);
  
      return () => {
        if (watchId !== null) {
          Geolocation.clearWatch(watchId);
        }
      }; // Cleanup on component unmount
    }, [steps]);
  
    const updateDriverLocation = async (longitude, latitude) => {
      try {
        const userData = await getRequestData();
        const requestData = {
          ...userData,
          longitude,
          latitude,
        };
        // console.log(requestData, "$$$$");
        const updateRes = await api.updatelocation(requestData);
        // Handle the response if needed
      } catch (error) {
        console.error('Error updating location:', error);
      }
    };
    const updateTraveledRoute = currentPosition => {
      if (steps.length > 0) {
        const traveledCoordinates = [
          ...(traveledRoute
            ? traveledRoute.features[0].geometry.coordinates
            : []),
          currentPosition,
        ];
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
        // setTraveledRoute(traveledGeoJSON);
      }
    };
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: Colors.white}}>
      
        <View style={styles.container}>
          <MapboxGL.MapView
            style={styles.map}
            styleURL="mapbox://styles/mapbox/outdoors-v12">
            <MapboxGL.Camera zoomLevel={17} centerCoordinate={startCoordinate} />
  
            
            <MapboxGL.MarkerView id="startMarker" coordinate={startCoordinate}>
              <View>
                <Image
                  source={require('../assets/images/warehouse.png')}
                  style={{height: 30, width: 30}}
                />
              </View>
            </MapboxGL.MarkerView>
  
            <MapboxGL.MarkerView id="endMarker" coordinate={endCoordinate}>
              <View>
                <Image
                  source={require('../assets/images/locationIcon.png')}
                  style={{height: 30, width: 30}}
                />
              </View>
            </MapboxGL.MarkerView>
  
            <MapboxGL.Images
              images={{start: require('../assets/images/Vehicle.png')}}
            />
  
            {/ Display Traveled Route /}
            {traveledRoute && (
              <MapboxGL.ShapeSource
                id="traveledRouteSource"
                shape={traveledRoute}>
                <MapboxGL.LineLayer
                  id="traveledRouteLine"
                  style={{lineColor: 'gray', lineWidth: 3}}
                />
              </MapboxGL.ShapeSource>
            )}
  
            {route && (
              <MapboxGL.ShapeSource id="routeSource" shape={route}>
                <MapboxGL.LineLayer
                  id="routeLine"
                  style={{lineColor: Colors.primary, lineWidth: 3}}
                />
              </MapboxGL.ShapeSource>
            )}
            <MapboxGL.Animated.ShapeSource
              id="bikeSource"
              shape={{
                type: 'Point',
                coordinates: bikePosition,
              }}>
              <MapboxGL.SymbolLayer
                id="bikeIcon"
                style={{
                  iconImage: 'start',
                  iconRotationAlignment: 'map',
                  iconRotate: ['get', 'bearing'], // Rotate icon based on bearing if available
                  iconSize: 0.2, // Adjust size as needed
                  iconAllowOverlap: true,
                  iconIgnorePlacement: true,
                }}
              />
            </MapboxGL.Animated.ShapeSource>
          </MapboxGL.MapView>
        </View>
      </SafeAreaView>
    );
  };
  export default Tracking;