// In App.js in a new project

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../screens/splash';
import Started from '../screens/started';
import Login from '../screens/login';
import EmailVerification from '../screens/emailVerification';
import Otp from '../screens/otp';
import Password from '../screens/password';
import Home from '../screens/home';
import UploadLicence from '../screens/uploadLicence';
import TruckInfo from '../screens/truckInfo';
import EditProfile from '../screens/editProfile';
import DrawerScreen from './drawer';
import Setting from '../screens/setting';
import Notification from '../screens/notification';
import Profile from '../screens/profile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LeaveForm from '../screens/leaveForm';


const Stack = createNativeStackNavigator();

const screens = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer >
                <Stack.Navigator initialRouteName='DrawerScreen' screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="Splash" component={Splash} />
                    <Stack.Screen name="Started" component={Started} />
                    <Stack.Screen name="Login" component={Login} />
                    <Stack.Screen name="EmailVerification" component={EmailVerification} />
                    <Stack.Screen name="Otp" component={Otp} />
                    <Stack.Screen name="Password" component={Password} />
                    {/* <Stack.Screen name="BottamScreens" component={BottamScreens} /> */}
                    <Stack.Screen name="UploadLicence" component={UploadLicence} />
                    <Stack.Screen name="TruckInfo" component={TruckInfo} />
                    <Stack.Screen name="EditProfile" component={EditProfile} />
                    <Stack.Screen name="DrawerScreen" component={DrawerScreen} />
                    {/* <Stack.Screen name="Home" component={Home} /> */}
                    <Stack.Screen name="Setting" component={Setting} />
                    <Stack.Screen name="Notification" component={Notification} />
                    <Stack.Screen name="Profile" component={Profile} />
                    <Stack.Screen name="LeaveForm" component={LeaveForm} />
                </Stack.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}

export default screens;