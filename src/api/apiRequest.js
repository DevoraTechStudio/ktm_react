
import AsyncStorage from '@react-native-async-storage/async-storage';

export const getRequestData = async () => {
  const userData = await AsyncStorage.getItem('DriverData');
  if (userData) {
    const { id, verifytoken } = JSON.parse(userData);
    return { driverid: id, token: verifytoken };
  }
  return null;
};

export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem('DriverData');
    if (userData) {
      const user = JSON.parse(userData);
      return user; // Return the user object directly
    }
    return null; // Return null if there's no user data
  } catch (error) {
    console.error("Error fetching user data from AsyncStorage:", error);
    return null; // Return null in case of an error
  }
};
