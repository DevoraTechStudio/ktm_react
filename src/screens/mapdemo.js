import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';
import axios from 'axios';

const MAPBOX_ACCESS_TOKEN = 'YOUR_MAPBOX_ACCESS_TOKEN'; // Replace with your Mapbox access token
const data = {
    "success": true,
    "message": "Successfully found trips",
    "drivertrips": [
        {
            // ... other data ...
            "stops": [
                // Stops data
            ]
        }
    ]
};


const ClosestStops = () => {
    const [bikePosition, setBikePosition] = useState([37.7749, -122.4194]); // Example location
    const [closestStops, setClosestStops] = useState([]);

    const getDistance = async (start, end) => {
        try {
            const response = await axios.get(
                `https://api.mapbox.com/directions/v5/mapbox/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?access_token=${MAPBOX_ACCESS_TOKEN}&geometries=geojson`
            );
            const distance = response.data.routes[0].distance / 1000; // Distance in kilometers
            return distance;
        } catch (error) {
            console.error('Error fetching distance from Mapbox:', error);
            return Infinity; // Return a high value in case of error
        }
    };

    const handleFindClosestStops = async () => {
        const stops = data.drivertrips[0].stops;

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
                    { latitude: parseFloat(stop.latitude), longitude: parseFloat(stop.longitude) }
                ),
            }))
        );

        // Filter stops within the maximum distance
        const filteredStops = distances.filter(stop => stop.distance <= maxDistance);

        setClosestStops(filteredStops);
    };

    return (
        <View>
            <Button title="Find Closest Stops" onPress={handleFindClosestStops} />
            {closestStops.map(stop => (
                <Text key={stop._id}>
                    Stop Address: {stop.stopadress}, Distance: {stop.distance.toFixed(2)} km
                </Text>
            ))}
        </View>
    );
};

export default ClosestStops;
