import React from 'react';
import {
    FlatList,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import Header from '../componets/header';
import { Colors } from '../constant/colors';
import { Medium, Regular } from '../constant/styles';
import { IMAGES } from '../constant/images';

const TruckInfo = () => {
    const truckData = [
        {
            id: '1',
            // name: 'Joshcarle',
            // tripmail: 'joshcarle@gmail.com',
            // invoiceNo: '+977 1234567895',
            // address:'Master Marg 14, Kathmandu 44600, Nepal',
            // bdate:'15/12/1990',
            // hiredate:'12/02/2023',
            tenderConfirmation: IMAGES.eye,
            tenderDownload: IMAGES.download,
            // proofOfDelivery: IMAGES.eye,
            // route: 'Edit',
            // appointmentTime:'12/02/2015',
            // checkinDate:'12/02/2015 at 14:00',
            // checkoutDate:'12/02/2015 at 14:30',
        }
    ];

    const documents = [
        { id: '1', title: 'Registration', expiration: '30/12/2025' },
        { id: '2', title: 'Insurance', expiration: '30/12/2025' },
        { id: '3', title: 'DOT Inspection', expiration: '30/12/2025' },
        { id: '4', title: 'FMSCA Motor Carrier Certificate', expiration: '30/12/2025' },
        { id: '5', title: 'IFTA License', expiration: '30/12/2025' },
        { id: '6', title: 'UCR Registration', expiration: '30/12/2025' },
        { id: '7', title: 'Kentucky Weigh Station Permit', expiration: '30/12/2025' },
        { id: '8', title: 'New York Hub Sticker', expiration: '30/12/2025' },
        { id: '9', title: 'Connecticut Hub Sticker', expiration: '30/12/2025' },
        { id: '10', title: 'New Mexico Hub Sticker', expiration: '30/12/2025' },
        { id: '11', title: 'SCAC', expiration: '30/12/2025' },
        { id: '12', title: 'BOC-3', expiration: '30/12/2025' },
        { id: '13', title: 'ELD Manual', expiration: '30/12/2025' },
        { id: '14', title: '2290', expiration: '30/12/2025' },
        { id: '15', title: 'SCAC', expiration: '30/12/2025' },
    ];


    const renderItem = ({ item }) => (
        <View style={styles.view}>
            <View>
                <Text style={styles.txt2}>{item.title}</Text>
                <Text style={styles.txt1}>Expiration Date: {item.expiration}</Text>
            </View>
            <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', position: 'absolute', right: 35 }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.black} source={truckData[0].tenderConfirmation} />
            </View>
            <View style={{ height: 30, width: 30, borderWidth: 1, borderRadius: 4, borderColor: Colors.border, justifyContent: 'center', backgroundColor: Colors.primary }}>
                <Image style={{ height: 16, width: 16, alignSelf: 'center' }} tintColor={Colors.white} source={truckData[0].tenderDownload} />
            </View>
        </View>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title={'Trucks Info'} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <View style={styles.headerContainer}>
                        <View style={styles.headerRow}>
                            <Text style={styles.title}>#ktm000001</Text>
                            <Text style={styles.plateNumber}>
                                Plate No.<Text style={styles.plateNumberHighlight}> P946 HME</Text>
                            </Text>
                        </View>

                    </View>

                    <FlatList
                        ListHeaderComponent={() => {
                            return (
                                <>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Modal Name</Text>
                                        <Text style={styles.plateNumber2}>
                                            Tata Ultra 2821.T
                                        </Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Truck Year</Text>
                                        <Text style={styles.plateNumber2}>
                                            1998
                                        </Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>Odometer Miles</Text>
                                        <Text style={styles.plateNumber2}>
                                            78,452,15 M
                                        </Text>
                                    </View>
                                    <View style={styles.headerRow2}>
                                        <Text style={styles.title2}>VIN Number</Text>
                                        <Text style={styles.plateNumber2}>
                                            5YJSA1DG9DFP14705
                                        </Text>
                                    </View>
                                </>
                            )
                        }}
                        data={documents}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContentContainer}
                        ItemSeparatorComponent={() => {
                            return (
                                <View style={{height:1,backgroundColor: Colors.border}} />
                            )
                        }
                        }
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 7,
        paddingBottom: 15,
        marginTop: 30,
        overflow: 'hidden',
        marginBottom: 20
    },
    headerContainer: {
        borderBottomWidth: 1,
        paddingHorizontal: 20,
        borderColor: Colors.border,
        paddingBottom: 10,
        backgroundColor: '#FAFBFE',
        paddingTop: 15,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 5,
    },
    headerRow2: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 10,
        borderBottomWidth: 1, borderBottomColor: Colors.border
    },
    title: {
        fontSize: 15,
        fontFamily: Medium,
        color: Colors.black,
    },
    title2: {
        fontSize: 15,
        fontFamily: Medium,
        color: Colors.gray7,
        marginTop: 20
    },
    plateNumber: {
        fontSize: 14,
        fontFamily: Medium,
        color: Colors.bluegray,
    },
    plateNumber2: {
        fontSize: 13,
        fontFamily: Regular,
        color: Colors.black,
        marginTop: 20
    },
    plateNumberHighlight: {
        color: Colors.primary,
    },
    listContentContainer: {
        paddingHorizontal: 20,
    },
    txt1: {
        fontSize: 13,
        fontFamily: Medium,
        color: Colors.gray7,
    },
    txt2: {
        fontSize: 13,
        fontFamily: Medium,
        color: Colors.primary,
    },
    view: {
        flexDirection: "row",
        marginTop: 15,
        justifyContent: "space-between",
        borderColor: Colors.border,
        paddingBottom: 10,
    },
});

export default TruckInfo;
