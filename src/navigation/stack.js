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
import EditProfile from '../screens/editProfile';
import DrawerScreen from './drawer';
import Setting from '../screens/setting';
import Notification from '../screens/notification';
import Profile from '../screens/profile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LeaveForm from '../screens/leaveForm';
import OdometerMiles from '../screens/odometerMiles';
import Details from '../screens/details';
import Proof from '../screens/proof';
import Expense from '../screens/expense';
import Comment from '../screens/comment';
import Stop from '../screens/stop';


const Stack = createNativeStackNavigator();

const screens = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer >
                <Stack.Navigator initialRouteName='' screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="Splash" component={Splash} />
                    <Stack.Screen name="Started" component={Started} />
                    <Stack.Screen name="Login" component={Login} />
                    <Stack.Screen name="EmailVerification" component={EmailVerification} />
                    <Stack.Screen name="Otp" component={Otp} />
                    <Stack.Screen name="Password" component={Password} />
                    {/* <Stack.Screen name="BottamScreens" component={BottamScreens} /> */}
                    <Stack.Screen name="UploadLicence" component={UploadLicence} />
                    <Stack.Screen name="EditProfile" component={EditProfile} />
                    <Stack.Screen name="DrawerScreen" component={DrawerScreen} />
                    {/* <Stack.Screen name="Home" component={Home} /> */}
                    <Stack.Screen name="Setting" component={Setting} />
                    <Stack.Screen name="Profile" component={Profile} />
                    <Stack.Screen name="LeaveForm" component={LeaveForm} />
                    <Stack.Screen name="OdometerMiles" component={OdometerMiles} />
                    <Stack.Screen name="Details" component={Details} />
                    <Stack.Screen name="Proof" component={Proof} />
                    <Stack.Screen name="Expense" component={Expense} />
                    <Stack.Screen name="Comment" component={Comment} />
                    <Stack.Screen name="Stop" component={Stop} />
                </Stack.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}

export default screens;