
// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import { DrawerContentScrollView, DrawerItem, createDrawerNavigator } from '@react-navigation/drawer';
// import { Colors } from '../constant/colors';
// import { IMAGES } from '../constant/images';
// import { Medium } from '../constant/styles';
// import { useNavigation } from '@react-navigation/native';
// import Home from '../screens/home';
// import Delivery from '../screens/delivery';
// import Notification from '../screens/notification';
// import Setting from '../screens/setting';

// const Drawer = createDrawerNavigator();
// const CustomDrawerContent = (props) => {
//     const { navigation } = props;
//     return (
//         <DrawerContentScrollView  {...props}>
//             <View style={{ marginTop: 20, borderRadius: 10, borderColor: Colors.gray4, marginBottom: 25, borderBottomWidth: 1, paddingBottom: 15 }}>
//                 <View style={{ flexDirection: 'row', paddingHorizontal: 10, alignItems: 'center' }}>
//                     <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={{ backgroundColor: '#E6EFF7', height: 70, width: 70, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
//                         <View style={{ backgroundColor: '#C4DAED', height: 60, width: 60, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
//                             <Image source={IMAGES.user} style={{ height: 50, width: 50, borderRadius: 30 }} />
//                         </View>
//                     </TouchableOpacity>
//                     <View style={{ paddingLeft: 10 }} >
//                         <Text style={styles.text}>JOSH@GMAIL.COM</Text>
//                         <View style={{ backgroundColor: Colors.gray3, borderRadius: 7, marginTop: 5, width: 100 }}>
//                             <Text style={[styles.text, { marginTop: 0, paddingVertical: 5, alignSelf: 'center', fontSize: 12 }]}>Unverified</Text>
//                         </View>
//                     </View>
//                     <TouchableOpacity
//                         onPress={() => navigation.closeDrawer()}
//                         style={{
//                             position: "absolute",
//                             right: 20,
//                             borderWidth: 1,
//                             borderRadius: 7,
//                             borderColor: Colors.primary,
//                             height: 30,
//                             width: 30,
//                             justifyContent: "center",
//                             alignItems: "center",
//                         }}
//                     >
//                         <Image
//                             source={IMAGES.close}
//                             style={{
//                                 height: 24,
//                                 width: 24,
//                             }}
//                         />
//                     </TouchableOpacity>
//                 </View>
//             </View>
//             <DrawerItem
//                 label="Deliveries"
//                 onPress={() => navigation.navigate('Delivery')}
//                 labelStyle={styles.drawerItemLabel}
//                 style={styles.drawerItem}
//                 icon={() => <Image source={IMAGES.truck} style={styles.icon} />}
//             />
//             <DrawerItem
//                 label="Notification"
//                 onPress={() => navigation.navigate('Notification')}
//                 labelStyle={styles.drawerItemLabel}
//                 style={styles.drawerItem}
//                 icon={() => <Image source={IMAGES.notification1} style={styles.icon} />}
//             />
//             <DrawerItem
//                 label="Setting"
//                 onPress={() => navigation.navigate('Setting')}
//                 labelStyle={styles.drawerItemLabel}
//                 style={styles.drawerItem}
//                 icon={() => <Image source={IMAGES.setting1} style={styles.icon} />}
//             />
//         </DrawerContentScrollView>
//     );
// };

// const styles = StyleSheet.create({
//     text: {
//         fontSize: 13, fontFamily: Medium, color: Colors.black,
//     },
//     drawerItem: {
//         // marginVertical: 5,
//     },
//     drawerItemLabel: {
//         fontSize: 15, fontFamily: Medium, color: Colors.black, right: 15
//     },
//     icon: {
//         width: 35,
//         height: 35,
//     },
// });

// const DrawerScreen = () => {
//     return (
//         <Drawer.Navigator

//             screenOptions={{
//                 headerShown: false,

//                 drawerStyle: {
//                     borderTopRightRadius: 30, borderBottomRightRadius: 30
//                 }
//             }}
//             drawerContent={props => <CustomDrawerContent {...props} />}>
//             <Drawer.Screen name="Home" component={Home} />
//             <Drawer.Screen name="Delivery" component={Delivery} />
//             <Drawer.Screen name="Notification" component={Notification} />
//             <Drawer.Screen name="Setting" component={Setting} />
//         </Drawer.Navigator>
//     );
// }

// export default DrawerScreen;
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItem, createDrawerNavigator } from '@react-navigation/drawer';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium } from '../constant/styles';
import { useNavigation } from '@react-navigation/native';
import Home from '../screens/home';
import Delivery from '../screens/delivery';
import Notification from '../screens/notification';
import Setting from '../screens/setting';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
    const { navigation } = props;
    return (
        <DrawerContentScrollView bounces={false} {...props}>
            <View style={styles.profileContainer}>
                <View style={styles.profileInfo}>
                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }} onPress={() => navigation.navigate('Profile')}>
                        <View style={styles.profileImageWrapper}>
                            <View style={styles.profileImageInnerWrapper}>
                                <Image source={IMAGES.user} style={styles.profileImage} />
                            </View>
                        </View>
                        <View style={styles.profileTextContainer}>
                            <Text style={styles.text}>JOSH@GMAIL.COM</Text>
                            <View style={styles.unverifiedBadge}>
                                <Text style={styles.unverifiedText}>Unverified</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => navigation.closeDrawer()}
                        style={styles.closeButton}
                    >
                        <Image source={IMAGES.close} style={styles.closeIcon} />
                    </TouchableOpacity>
                </View>
            </View>
            {/* <DrawerItem
                label="Home"
                onPress={() => navigation.navigate('Home')}
                labelStyle={styles.drawerItemLabel}
                style={styles.drawerItem}
                icon={() => <Image source={IMAGES.home1} style={styles.icon} />}
            /> */}
            <DrawerItem
                label="Deliveries"
                onPress={() => navigation.navigate('Delivery')}
                labelStyle={styles.drawerItemLabel}
                style={styles.drawerItem}
                icon={() => <Image source={IMAGES.truck} style={styles.icon} />}
            />
            <DrawerItem
                label="Notification"
                onPress={() => navigation.navigate('Notification')}
                labelStyle={styles.drawerItemLabel}
                style={styles.drawerItem}
                icon={() => <Image source={IMAGES.notification1} style={styles.icon} />}
            />
            <DrawerItem
                label="Setting"
                onPress={() => navigation.navigate('Setting')}
                labelStyle={styles.drawerItemLabel}
                style={styles.drawerItem}
                icon={() => <Image source={IMAGES.setting1} style={styles.icon} />}
            />
        </DrawerContentScrollView>
    );
};

const styles = StyleSheet.create({
    profileContainer: {
        marginTop: 20,
        borderRadius: 10,
        borderColor: Colors.gray4,
        marginBottom: 10,
        borderBottomWidth: 1,
        paddingBottom: 15,
        // backgroundColor:'red'
    },
    profileInfo: {
        flexDirection: 'row',
        paddingHorizontal: 10,
        alignItems: 'center',
    },
    profileImageWrapper: {
        backgroundColor: '#E6EFF7',
        height: 70,
        width: 70,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImageInnerWrapper: {
        backgroundColor: '#C4DAED',
        height: 60,
        width: 60,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImage: {
        height: 50,
        width: 50,
        borderRadius: 30,
    },
    profileTextContainer: {
        paddingLeft: 10,
    },
    text: {
        fontSize: 13,
        fontFamily: Medium,
        color: Colors.black,
    },
    unverifiedBadge: {
        backgroundColor: Colors.gray3,
        borderRadius: 7,
        marginTop: 5,
        width: 100,
    },
    unverifiedText: {
        marginTop: 0,
        paddingVertical: 5,
        alignSelf: 'center',
        fontSize: 12,
    },
    closeButton: {
        position: "absolute",
        right: 20,
        borderWidth: 1,
        borderRadius: 7,
        borderColor: Colors.primary,
        height: 30,
        width: 30,
        justifyContent: "center",
        alignItems: "center",
    },
    closeIcon: {
        height: 24,
        width: 24,
    },
    drawerItem: {
        marginVertical: 0,
    },
    drawerItemLabel: {
        fontSize: 15,
        fontFamily: Medium,
        color: Colors.black,
        right: 15,
    },
    icon: {
        width: 35,
        height: 35,
    },
});

const DrawerScreen = () => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: Colors.white, // Change the background color to notice the border radius
                    borderTopRightRadius: 20,
                    borderBottomRightRadius: 20,
                },
                drawerType: 'front', // Ensure the drawer type is set to 'front'
            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen name="Home" component={Home} />
            <Drawer.Screen name="Delivery" component={Delivery} />
            <Drawer.Screen name="Notification" component={Notification} />
            <Drawer.Screen name="Setting" component={Setting} />
        </Drawer.Navigator>
    );
};

export default DrawerScreen;
