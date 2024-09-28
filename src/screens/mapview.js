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
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(0);
  // const [closestStops, setClosestStops] = useState([]);
  const [show, setShow] = useState(true);
  // const [bikePosition, setBikePosition] = useState([37.7749, -122.4194]); // Example location
  const [closestStops, setClosestStops] = useState([]);
  const GOOGLE_MAPS_API_KEY = "AIzaSyBVCjdibPBQN8s0Iy06ITwgMvrRZZRLcog"; // Replace with your Google Maps API key

  const getDistance = async (start, end) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${start.latitude},${start.longitude}&destinations=${end.latitude},${end.longitude}&mode=walking&key=${GOOGLE_MAPS_API_KEY}`
      );

      const element = response.data.rows[0].elements[0];

      if (element.status === "OK") {
        const distance = element.distance.value / 1000; // Distance in kilometers
        return distance;
      } else if (element.status === "ZERO_RESULTS") {
        console.warn("No route found between the origin and destination.");
        return Infinity; // Return a high value to filter out this stop
      } else {
        console.error("Error in distance calculation:", element.status);
        return Infinity; // Return a high value in case of other errors
      }
    } catch (error) {
      console.error("Error fetching distance from Google Maps:", error);
      return Infinity; // Return a high value in case of error
    }
  };

  const handleFindClosestStops = async () => {
    const stops = item.stops;

    // Define a maximum distance (in kilometers) to filter stops
    const maxDistance = 10;

    // Get distances to each stop
    const distances = await Promise.all(
      stops.map(async (stop) => ({
        ...stop,
        latitude: parseFloat(stop.latitude),
        longitude: parseFloat(stop.longitude),
        distance: await getDistance(
          { latitude: bikePosition[0], longitude: bikePosition[1] },
          {
            latitude: parseFloat(stop.latitude),
            longitude: parseFloat(stop.longitude),
          }
        ),
      }))
    );

    // Filter stops within the maximum distance
    const filteredStops = distances.filter(
      (stop) => stop.distance <= maxDistance
    );

    setClosestStops(filteredStops);
  };
  // const getDistance = async (start, end) => {
  //   try {
  //     const response = await axios.get(
  //       `https://api.mapbox.com/directions/v5/mapbox/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?access_token=${accessToken}&geometries=geojson`
  //     );
  //     const distance = response.data.routes[0].distance / 1000; // Distance in kilometers
  //     return distance;
  //   } catch (error) {
  //     console.error('Error fetching distance from Mapbox:', error);
  //     return Infinity; // Return a high value in case of error
  //   }
  // };
  // const getDistance = async (start, end) => {
  //   try {
  //     const response = await axios.get(
  //       `https://api.mapbox.com/directions/v5/mapbox/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?access_token=${accessToken}&geometries=geojson`
  //     );

  //     // Check if routes exist and are not empty
  //     if (response.data.routes && response.data.routes.length > 0) {
  //       const distance = response.data.routes[0].distance / 1000; // Distance in kilometers
  //       return distance;
  //     } else {
  //       console.warn('No routes found for the provided coordinates:', { start, end });
  //       return Infinity; // Return a high value if no routes found
  //     }
  //   } catch (error) {
  //     console.error('Error fetching distance from Mapbox:', error);
  //     return Infinity; // Return a high value in case of error
  //   }
  // };

  // const getDistance = async (start, end) => {
  //   try {
  //     const response = await axios.get(
  //       `https://api.mapbox.com/directions/v5/mapbox/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?access_token=${accessToken}&geometries=geojson`
  //     );

  //     // Check if routes exist and are not empty
  //     if (response.data.routes && response.data.routes.length > 0) {
  //       const distance = response.data.routes[0].distance / 1000; // Distance in kilometers
  //       return distance;
  //     } else {
  //       console.warn("No routes found for the provided coordinates:", {
  //         start,
  //         end,
  //       });
  //       return Infinity; // Return a high value if no routes found
  //     }
  //   } catch (error) {
  //     console.error("Error fetching distance from Mapbox:", error);
  //     return Infinity; // Return a high value in case of error
  //   }
  // };
  // const handleFindClosestStops = async () => {
  //   const stops = item.stops;

  //   // Define a maximum distance (in kilometers) to filter stops
  //   const maxDistance = 10;

  //   // Get distances to each stop
  //   const distances = await Promise.all(
  //     stops.map(async (stop) => {
  //       const latitude = parseFloat(stop.latitude);
  //       const longitude = parseFloat(stop.longitude);
  //       const distance = await getDistance(
  //         { latitude: bikePosition[0], longitude: bikePosition[1] }, // Make sure bikePosition is [latitude, longitude]
  //         { latitude, longitude }
  //       );
  //       console.log(`Stop ${stop.stopadress} is ${distance} km away.`);
  //       return {
  //         ...stop,
  //         latitude,
  //         longitude,
  //         distance,
  //       };
  //     })
  //   );

  //   // Filter stops within the maximum distance
  //   const filteredStops = distances.filter(
  //     (stop) => stop.distance <= maxDistance
  //   );

  //   setClosestStops(filteredStops);
  // };
  // const handleFindClosestStops = async () => {
  //   const stops = item.stops;

  //   // Define a maximum distance (in kilometers) to filter stops
  //   const maxDistance = 10;

  //   // Get distances to each stop
  //   const distances = await Promise.all(
  //     stops.map(async (stop) => ({
  //       ...stop,
  //       latitude: parseFloat(stop.latitude),
  //       longitude: parseFloat(stop.longitude),
  //       distance: await getDistance(
  //         { latitude: bikePosition[0], longitude: bikePosition[1] },
  //         { latitude: parseFloat(stop.latitude), longitude: parseFloat(stop.longitude) }
  //       ),
  //     }))
  //   );

  //   // Filter stops within the maximum distance
  //   const filteredStops = distances.filter(stop => stop.distance <= maxDistance);

  //   setClosestStops(filteredStops);
  // };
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
      console.log(endCoord, "-----------> endCoord");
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

  // useEffect(() => {
  //   const requestPermissions = async () => {
  //     if (Platform.OS === "android") {
  //       try {
  //         const result = await PermissionsAndroid.request(
  //           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
  //         );
  //         if (result === PermissionsAndroid.RESULTS.GRANTED) {
  //           getLocation();
  //         } else {
  //           console.log("Location permission denied");
  //         }
  //       } catch (error) {
  //         console.error("Permission error:", error);
  //       }
  //     } else {
  //       getLocation();
  //     }
  //   };
  //   requestPermissions();
  // }, []);
  // const requestLocationPermissioniosssss = async () => {
  //   try {
  //     const result = await request(
  //       Platform.OS === 'ios'
  //         ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
  //         : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
  //     );

  //     if (result === RESULTS.GRANTED) {
  //       console.log('Location permission granted');
  //     } else {
  //       console.log('Location permission denied');
  //     }
  //   } catch (error) {
  //     console.error('Error requesting location permission:', error);
  //   }
  // };
  useEffect(() => {
    // requestLocationPermissioniosssss();
    // Request location permission for Android
    const requestLocationPermission = async () => {
      if (Platform.OS === "android") {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
              title: "Location Permission",
              message: "App needs access to your location.",
              buttonNeutral: "Ask Me Later",
              buttonNegative: "Cancel",
              buttonPositive: "OK",
            }
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            console.log("Location permission denied");
            return;
          }
        } catch (err) {
          console.warn(err);
          return;
        }
      }
      getLocation();
    };

    // Function to get location with retries
    const getLocation = (retries = 3) => {
      // console.log('eeee');

      Geolocation.getCurrentPosition(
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
          switch (error.code) {
            case Geolocation.PERMISSION_DENIED:
              console.error("Permission denied:", error.message);
              break;
            case Geolocation.POSITION_UNAVAILABLE:
              console.error("Position unavailable:", error.message);
              break;
            case Geolocation.TIMEOUT:
              console.error("Request timed out:", error.message);
              break;
            default:
              // console.error("Error getting location:", error.message);
              break;
          }
          if (retries > 0) {
            // console.log("Retrying...");
            setTimeout(() => getLocation(retries - 1), 5000); // Retry after 5 seconds
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 20000, // Increased timeout
          maximumAge: 10000,
        }
      );
    };

    requestLocationPermission();

    // Set interval to get location every 5 seconds
    const interval = setInterval(() => {
      getLocation(); // Request location periodically
    }, 5000);

    return () => clearInterval(interval); // Clear interval on component unmount
  }, []);

  const getLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        console.log("Current Position:", position.coords.latitude);
        console.log("Current Position:", position.coords.longitude);
        setLocation(position.coords);
        // updateDriverLocation(position.coords.longitude,position.coords.latitude);
      },
      (error) => {
        console.log("Error:", error.code, error.message);
      }
    );
  };

  useEffect(() => {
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

  useEffect(() => {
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
        distanceFilter: 1,
        interval: 2000,
        fastestInterval: 1000,
      }
    );
    setWatchId(id);

    return () => {
      if (watchId !== null) {
        Geolocation.clearWatch(watchId);
      }
    };
  }, [steps, bikePosition]);

  const updateDriverLocation = async (longitude, latitude) => {
    console.log("longitude", longitude, latitude);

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
        style={{ position: "absolute", right: 24, top: 150, zIndex: 30 }}
      >
        <Image source={IMAGES.layer} style={{ height: 50, width: 50 }} />
      </TouchableOpacity>
      {Visible && (
        <>
          <TouchableOpacity
            onPress={() => setUrlview("mapbox://styles/mapbox/outdoors-v12")}
            style={{ position: "absolute", right: 24, top: 210, zIndex: 30 }}
          >
            <Image source={IMAGES.map} style={{ height: 50, width: 50 }} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setUrlview(MapboxGL.StyleURL.Satellite)}
            style={{ position: "absolute", right: 24, top: 270, zIndex: 30 }}
          >
            <Image source={IMAGES.satelite} style={{ height: 50, width: 50 }} />
          </TouchableOpacity>
        </>
      )}
      {/* <Button title="Find Closest Stops" onPress={handleFindClosestStops} /> */}
      {/* {closestStops.map(stop => (
        <Text key={stop._id}>
          Stop Address: {stop.stopadress}, Distance: {stop.distance.toFixed(2)} km
        </Text>
      ))} */}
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
                      source={
                        ind === 0 || ind === item.stops.length - 1
                          ? IMAGES.roundlocation
                          : IMAGES.round
                      }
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
          {/* <View style={styles.routeDetails}>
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
          </View> */}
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

      {/* <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)}>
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
      </Modal> */}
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
    paddingHorizontal: 24,
    paddingVertical: 10,
    width: "85%",
    alignSelf: "center",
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
    position: "absolute",
    right: 155,
    top: 15,
    backgroundColor: "#E5E5FF",
    paddingVertical: 10,
    borderRadius: 5,
    paddingHorizontal: 15,
  },
  tempText: {
    fontSize: 12,
    fontFamily: SemiBold,
    color: "#0000FF",
  },
  statusInfo: {
    position: "absolute",
    right: 50,
    top: 15,
    backgroundColor: "#FFF6E5",
    paddingVertical: 10,
    borderRadius: 5,
    paddingHorizontal: 15,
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
