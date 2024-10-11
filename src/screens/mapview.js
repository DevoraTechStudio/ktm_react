import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  ActivityIndicator,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Text,
  Platform,
  TextInput,
  PermissionsAndroid,
  Alert,
  FlatList,
  Button,
} from "react-native";
import MapboxGL from "@rnmapbox/maps";
import axios from "axios";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import { Medium, Regular, SemiBold } from "../constant/styles";
import CustomButton from "../componets/button";
import { RFValue } from "react-native-responsive-fontsize";
import { widthPercentageToDP } from "react-native-responsive-screen";
import Modal from "react-native-modal";
import Header from "../componets/header";
import Geolocation from "@react-native-community/geolocation";
import { check, request, PERMISSIONS, RESULTS } from "react-native-permissions";

import api from "../api/apiCall";
import apiConstant from "../api/apiConstant";
import { getData } from "../utils/storeData";

const accessToken =
  "pk.eyJ1IjoiYWtpYmx1ZTEyMyIsImEiOiJjbHhiemk0NGkwMTc0MmlwdXEzOGE3d2p2In0.h73V6sBZX27GhzZKct8UJQ";
MapboxGL.setAccessToken(accessToken);

const Mapview = ({ navigation, route }) => {
  const { item } = route.params || {};

  const [Visible, setVisible] = useState(false);
  const [routee, setRoutee] = useState(null);
  const [urlview, setUrlview] = useState("mapbox://styles/mapbox/outdoors-v12");
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [traveledRoute, setTraveledRoute] = useState(null);
  const [intervalId, setIntervalId] = useState(null);
  const [location, setLocation] = useState(null);
  const [steps, setSteps] = useState([]);
  const [startCoordinate, setStartCoordinate] = useState([0, 0]);
  const [endCoordinate, setEndCoordinate] = useState([0, 0]);
  const [bikePosition, setBikePosition] = useState([0, 0]);
  const [watchId, setWatchId] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState(null);
  const [checkpoints, setCheckpoints] = useState([]);
  const [show, setShow] = useState(true);
  // useEffect(() => {
  //   const id = Geolocation.watchPosition(
  //     position => {
  //       const { latitude, longitude } = position.coords;
  //       // setBikePosition([longitude, latitude]);
  //       console.log(
  //         [longitude, latitude],
  //         '--------------------> Driver position',
  //       );
  //       // updateDriverLocation(longitude, latitude);
  //       // updateTraveledRoute([longitude, latitude]);
  //     },
  //     error => {
  //       console.error('Error getting location:', error);
  //     },
  //     {
  //       enableHighAccuracy: true,
  //       distanceFilter: 1,
  //       interval: 2000,
  //       fastestInterval: 1000,
  //     },
  //   );
  //   setWatchId(id);

  //   return () => {
  //     if (watchId !== null) {
  //       Geolocation.clearWatch(watchId);
  //     }
  //   }; // Cleanup on component unmount
  // }, [steps]);

  useEffect(() => {
    if (item) {
      const startCoord = [
        parseFloat(item.stops[0].longitude),
        parseFloat(item.stops[0].latitude),
      ];
      // const endCoord = [
      //   parseFloat(item.stops[1].longitude),
      //   parseFloat(item.stops[1].latitude),
      // ];
      const endCoord = [
        parseFloat(item.stops[item.stops.length - 1].longitude),
        parseFloat(item.stops[item.stops.length - 1].latitude),
      ];
      const waypoints = item.stops
        .slice(1, -1)
        .map((stop) => [parseFloat(stop.longitude), parseFloat(stop.latitude)]);

      setStartCoordinate(startCoord);
      setEndCoordinate(endCoord);
      // console.log(endCoord, "-----------> endCoord");
      // setBikePosition(startCoord);
      // Calculate estimated delivery time
      calculateDeliveryTime(startCoord, endCoord);
      // fetchRoute(startCoord, endCoord);
      // // setCheckpoints(item.stops.map(stop => [parseFloat(stop.longitude), parseFloat(stop.latitude)]));
      fetchRoute(startCoord, endCoord, waypoints);
      setCheckpoints(
        item.stops.map((stop) => [
          parseFloat(stop.longitude),
          parseFloat(stop.latitude),
        ])
      );
    }
  }, [item]);

  const calculateDeliveryTime = async (startCoord, endCoord) => {
    try {
      // Calculate distance using Mapbox Directions API
      const response = await axios.get(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoord.join(
          ","
        )};${endCoord.join(",")}?access_token=${accessToken}`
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
      console.error("Error calculating delivery time:", error);
    }
  };

  const formatTravelTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours} hr ${minutes} min`;
  };

  const getLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log("Current Position:---", latitude);
        console.log("Current Position:---", longitude);
        setLocation(position.coords);
        setBikePosition([longitude, latitude]);
        updateDriverLocation(longitude, latitude);
        updateTraveledRoute([longitude, latitude]);
      },
      (error) => {
        console.log("Error:", error.code, error.message);
      },
      // {
      //   enableHighAccuracy: true,
      //   timeout: 20000, // Adjusted timeout
      //   maximumAge: 10000, // Accept location data up to 10 seconds old
      // }
    );
  };
  useEffect(() => {
    console.log(
      '--------------------> Driver position',
    );
    const id123 = Geolocation.watchPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setBikePosition([longitude, latitude]);
        console.log(
          [longitude, latitude],
          '--------------------> Driver position',
        );
        // updateDriverLocation(longitude, latitude);
        // updateTraveledRoute([longitude, latitude]);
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
    setWatchId(id123);

    return () => {
      if (watchId !== null) {
        Geolocation.clearWatch(watchId);
      }
    }; // Cleanup on component unmount
  }, []);
  const watchPosition = () => {
    console.log('=======')
    try {
      console.log('*********')
      const watchId = Geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('Current Position:', latitude, longitude);
        },
        (error) => {
          console.error('Error getting location', error);
        },
        {
          enableHighAccuracy: true,  // Use high accuracy GPS
          distanceFilter: 0,         // Get updates as frequently as possible
          interval: 5000,            // Update every 5 seconds
          fastestInterval: 2000,     // Minimum wait time between updates
        }
      );
      return watchId;
    } catch (error) {
      console.error('An error occurred while watching position:', error);
    }
  };

  // // To clear the watcher when no longer needed
  // const clearWatch = (watchId) => {
  //   if (watchId != null) {
  //     Geolocation.clearWatch(watchId);
  //     console.log('Watch position cleared');
  //   }
  // };

  const getLocationnnnnn = () => {

    // try {
    //   console.log('847574584==-=');
    //   const watchId = Geolocation.watchPosition(
    //     (position) => {
    //       console.log('=-=-=-=-=-=-=-=-=-=-==-=');

    //       const { latitude, longitude } = position.coords;
    //       console.log("Current Position:---", latitude, longitude);
    //       // setCurrentPosition({ latitude, longitude });
    //     },
    //     (error) => console.log('Error', error),

    //   );
    //   // Store the watch ID for later clearing if necessary
    //   setWatchId(watchId);

    // } catch (error) {
    //   console.error('An unexpected error occurred while setting up watchPosition:', error);
    // }
  };

  useEffect(() => {
    getLocation();
    // Set interval to get location every 5 seconds
    const interval = setInterval(() => {
      getLocation();
      // getLocationnnnnn();
      watchPosition();
    }, 5000); // Call getLocation every 5 seconds

    // Clear the interval when the component unmounts to prevent memory leaks
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        const fineLocationGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "This app needs access to your location",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        const backgroundLocationGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
          {
            title: "Background Location Permission",
            message: "This app needs access to your location in the background",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        return (
          fineLocationGranted === PermissionsAndroid.RESULTS.GRANTED &&
          backgroundLocationGranted === PermissionsAndroid.RESULTS.GRANTED
        );
      }
      // if (Platform.OS === "android") {
      //   try {
      //     const granted = await PermissionsAndroid.request(
      //       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      //     );
      //     if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      //       console.log("Location permission denied");
      //       return;
      //     }
      //     if (!granted) {
      //       console.log("Location permission not granted");
      //     }
      //   } catch (err) {
      //     console.warn(err);
      //   }
      // }
      startWatchingLocation();
    };

    const startWatchingLocation = () => {

      const id = Geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setBikePosition([longitude, latitude]);
          console.log(
            [longitude, latitude],
            "--------------------> Driver position"
          );
          updateDriverLocation(longitude, latitude);
          updateTraveledRoute([longitude, latitude]);
        },
        (error) => {
          console.error("Error getting location:", error);
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 1, // Trigger on 1 meter change
          interval: 2000, // Interval for updates
          fastestInterval: 1000, // Fastest interval
        }
      );

      // Clean up the watch when the component unmounts
      return () => Geolocation.clearWatch(id);
    };

    requestLocationPermission(); // Request permission and start watching

  }, []);
  useEffect(() => {
    // getLocation();
    const fetchRoute = async () => {
      // const dataaaa=await getData('CURRENTTRIPDATA');
      try {
        const response = await axios.get(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoordinate.join(
            ","
          )};${endCoordinate.join(
            ","
          )}?geometries=geojson&access_token=${accessToken}`
        );
        const routeData = response.data.routes[0].geometry;
        const routeGeoJSON = {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: routeData,
            },
          ],
        };
        setRoutee(routeGeoJSON);
        setSteps(routeData.coordinates);
      } catch (error) {
        // console.error("Error fetching route:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoute();
  }, []);

  // const fetchRoute = async (startCoord, endCoord) => {
  //   try {
  //     const response = await axios.get(
  //       `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoord.join(
  //         ","
  //       )};${endCoord.join(",")}?geometries=geojson&access_token=${accessToken}`
  //     );
  //     const routeData = response.data.routes[0].geometry;
  //     setRoutee({
  //       type: "FeatureCollection",
  //       features: [
  //         {
  //           type: "Feature",
  //           geometry: routeData,
  //         },
  //       ],
  //     });
  //   } catch (error) {
  //     console.error("Error fetching route:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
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
      // console.log("Coordinates String for API:", coordinatesString);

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
  //   const interval = setInterval(() => {
  //     Geolocation.getCurrentPosition(
  //       (position) => {
  //         const { latitude, longitude } = position.coords;
  //         setBikePosition([longitude, latitude]);
  //         console.log(
  //           [longitude, latitude],
  //           "--------------------> Driver position"
  //         );
  //         updateDriverLocation(longitude, latitude);
  //         updateTraveledRoute([longitude, latitude]);
  //       },
  //       (error) => {
  //         console.error("Error getting location:", error);
  //       },
  //       {
  //         enableHighAccuracy: true,
  //         timeout: 15000, // 15 seconds timeout
  //         maximumAge: 10000, // 10 seconds max age for a cached position
  //       }
  //     );
  //   }, 5000); // Run every 5 seconds

  //   return () => clearInterval(interval); // Clear interval on component unmount
  // }, []);


  const updateDriverLocation = async (longitude, latitude) => {
    // console.log("longitude", longitude, latitude);

    const DriverData = await getData("DriverData");
    const requestData = {
      token: DriverData.verifytoken,
      driverid: DriverData._id,
      tripid: item._id,
      latitude: latitude,
      longitude: longitude,
    };
    try {
      const res = await api.driverlocation(requestData);
      // console.log("@@@@@@@@@@@@", requestData);
      // setLoding(false)
      if (res.data.success) {
        console.log("successsssssssssss", res.data);
        // navigation.navigate("MapViewScreen");
      } else {
        Alert.alert(res.data.message);
      }
    } catch (err) {
      console.log("errorweger", err, requestData);
    }
  };
  const updateTraveledRoute = (currentPosition) => {
    if (steps.length > 0) {
      const traveledCoordinates = [
        ...(traveledRoute
          ? traveledRoute.features[0].geometry.coordinates
          : []),
        currentPosition,
      ];
      const traveledGeoJSON = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: "LineString",
              coordinates: traveledCoordinates,
            },
          },
        ],
      };
      // setTraveledRoute(traveledGeoJSON);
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
      <Header
        title={"Map View"}
        name={"Arrive at Stop"}
        edit
        onPress={() => navigation.navigate("ProofDelivery", { item: item })}
        back
      />
      <TouchableOpacity
        onPress={() => setVisible(!Visible)}
        style={{ position: "absolute", right: 10, top: 120, zIndex: 30 }}
      >
        <Image source={IMAGES.layer} style={{ height: 40, width: 40 }} />
      </TouchableOpacity>
      {Visible && (
        <>
          <TouchableOpacity
            onPress={() => setUrlview("mapbox://styles/mapbox/outdoors-v12")}
            style={{ position: "absolute", right: 10, top: 170, zIndex: 30 }}
          >
            <Image source={IMAGES.map} style={{ height: 40, width: 40 }} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setUrlview(MapboxGL.StyleURL.Satellite)}
            style={{ position: "absolute", right: 10, top: 220, zIndex: 30 }}
          >
            <Image source={IMAGES.satelite} style={{ height: 40, width: 40 }} />
          </TouchableOpacity>
        </>
      )}
      <View style={styles.container}>
        <MapboxGL.MapView
          style={styles.map}
          // styleURL={MapboxGL.StyleURL.Satellite}
          styleURL={urlview}
        >
          <MapboxGL.Camera zoomLevel={14} centerCoordinate={startCoordinate} />

          {/* Render Marker for each stop */}
          {item.stops.map((stop, index) => (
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
          ))}

          {/* Render route and other layers */}
          {routee && (
            <MapboxGL.ShapeSource id="routeSource" shape={routee}>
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
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: bikePosition,
              },
            }}
          >
            <MapboxGL.SymbolLayer
              id="bikeIcon"
              style={{
                iconImage: "bike",
                iconSize: 0.2,
              }}
            />
          </MapboxGL.ShapeSource>
        </MapboxGL.MapView>

        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setShow(!show)}
          style={styles.infoContainer}
        >
          <Text style={styles.trackingNumber}>
            {"#Ktm" + item.uniquetripid}
          </Text>
          <View style={styles.tempInfo}>
            <Text style={styles.tempText}>
              {item.temperature}
              {item.temptype == "celsius" ? "°C" : "°F"}
            </Text>
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusText}>
              {item.tripstatus == 0
                ? "Pending"
                : item.tripstatus == 1
                  ? "En Route"
                  : item.tripstatus == 2
                    ? "Deliverd"
                    : ""}
            </Text>
          </View>
          <Image
            source={IMAGES.down}
            style={[
              styles.collapseIcon,
              { transform: [{ rotate: show ? "0deg" : "270deg" }] },
            ]}
          />
          {show && (
            <FlatList
              data={item.stops}
              renderItem={({ item: dataaa, index: ind }) => {
                return (
                  <View style={styles.lcontainer}>
                    <Image
                      tintColor={
                        dataaa.stoptype == "delivery"
                          ? Colors.green
                          : Colors.primary
                      }
                      source={IMAGES.round}
                      style={{ height: 20, width: 20 }}
                    />
                    <Text style={styles.littletext}>{dataaa.stopadress}</Text>
                  </View>
                );
              }}
              ItemSeparatorComponent={() => {
                return (
                  <View>
                    <Image
                      style={{
                        height: 22,
                        width: 15,
                        left: 2.5,
                        top: 5,
                      }}
                      tintColor={Colors.black}
                      source={IMAGES.arrow}
                    />
                  </View>
                );
              }}
            />
          )}
        </TouchableOpacity>

        <View style={styles.buttonContainer}>
          <CustomButton
            marginHorizontal={1}
            onPress={() => navigation.navigate("NextStop", { data: item })}
            title={"Next Stop"}
            width={widthPercentageToDP("35")}
            backgroundColor={Colors.white}
            color={Colors.primary}
          />
          <CustomButton
            marginHorizontal={1}
            onPress={() => navigation.navigate("Details", { data: item })}
            title={"Trip Details"}
            width={widthPercentageToDP("35")}
          />
        </View>
      </View>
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
    justifyContent: "center",
    alignItems: "center",
  },
  infoContainer: {
    backgroundColor: Colors.white,
    position: "absolute",
    bottom: RFValue(60),
    paddingHorizontal: 15,
    paddingVertical: 10,
    width: "85%",
    alignSelf: "center",
    borderRadius: 10,
    // alignItems:'center',
    justifyContent: "center",
  },
  trackingNumber: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: Colors.primary,
    paddingBottom: 12,
    marginTop: 10,
  },
  tempInfo: {
    position: "absolute",
    right: 142,
    top: 15,
    backgroundColor: "#E5E5FF",
    paddingVertical: 8,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  tempText: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: "#0000FF",
  },
  statusInfo: {
    position: "absolute",
    right: 40,
    top: 15,
    backgroundColor: "#FFF6E5",
    paddingVertical: 8,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  statusText: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: "#FFA500",
  },
  routeDetails: {
    marginTop: 15,
  },
  routeDetailRow: {
    flexDirection: "row",
  },
  icon: {
    height: 20,
    width: 20,
  },
  arrow: {
    height: 19,
    width: 12,
    left: 3,
    // top: 1,
  },
  routeDetailText: {
    fontSize: 14,
    fontFamily: Regular,
    color: Colors.black,
    paddingLeft: 13,
    alignSelf: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: RFValue(10),
    alignSelf: "center",
    flexDirection: "row",
    // marginHorizontal: 24,
    width: "85%",
    justifyContent: "space-between",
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
    backgroundColor: "#E6EFF7",
    borderRadius: 7,
    marginTop: RFValue(5),
  },
  modalInput: {
    paddingVertical: Platform.OS === "ios" ? RFValue(10) : 0,
    borderWidth: 1,
    borderColor: Colors.gray1,
    borderRadius: 7,
    backgroundColor: "#FAFBFE",
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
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
    width: "85%",
  },
  modalNoteContainer: {
    paddingVertical: RFValue(12),
    backgroundColor: "#E6EFF7",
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
    alignSelf: "center",
  },
  collapseIcon: {
    height: 26,
    width: 26,
    position: "absolute",
    right: 10,
    top: 20,
  },
  lcontainer: {
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
  },
  littletext: {
    fontSize: 13,
    fontFamily: Medium,
    color: Colors.black,
    paddingLeft: 10,
    width: widthPercentageToDP(72),
  },
});

export default Mapview;
