// import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import { Colors } from '../constant/colors'
// import Header from '../componets/header'
// import Input from '../componets/input'
// import { RFValue } from 'react-native-responsive-fontsize'
// import { widthPercentageToDP } from 'react-native-responsive-screen'
// import CustomButton from '../componets/button'
// import { launchImageLibrary } from 'react-native-image-picker'
// import { IMAGES } from '../constant/images'

// const Expense = () => {
//     const [selectedImage, setSelectedImage] = useState(null);
//     const [plateNumber, setPlateNumber] = useState('');
//     const OpenGallery = () => {
//         const options = {
//             title: 'Image Picker',
//             mediaType: 'photo',
//             quality: 0.5,
//         };
//         launchImageLibrary(options, response => {
//             if (!response.didCancel && response.assets) {
//                 setSelectedImage(response.assets[0].uri);
//                 console.log('Response.assets', response.assets);
//             }
//         });
//     };
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//     <Header
//       back
//       title={"Trip Expense"}
//     />
//      <View
//                     style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                         alignItems: 'center',
//                         // backgroundColor: 'red',
//                         marginRight: 24,marginTop:20
//                     }}>
//                     <Input

//                         width={'115%'}
//                         value={plateNumber}
//                         onChangeText={txt => {
//                             setPlateNumber(txt);// Clear error when typing
//                         }}
//                         validation={'*'}
//                         title={'Upload Trailer Open Photo'}
//                         placeholder="Description"
//                         // error={plateNumberError}
//                     />
//                     <TouchableOpacity onPress={OpenGallery} >
//                         <Image source={selectedImage ? { uri: selectedImage } : IMAGES.camera1} style={{ height: 50, width: 50, top: 7, borderRadius: 7 }} />
//                     </TouchableOpacity>
//                 </View>
//                 <View style={{ position: 'absolute', bottom: RFValue(40), alignSelf: 'center' }}>
//             <CustomButton onPress={()=>navigation.navigate("Expense")}  title={'Next'} width={widthPercentageToDP('85')} />
//           </View>
//     </SafeAreaView>
//   )
// }

// export default Expense

// const styles = StyleSheet.create({})import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../constant/colors'
import Header from '../componets/header'
import Input from '../componets/input'
import { RFValue } from 'react-native-responsive-fontsize'
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'
import CustomButton from '../componets/button'
import { launchImageLibrary } from 'react-native-image-picker'
import { IMAGES } from '../constant/images' // Ensure you import your images correctly
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const Expense = ({navigation}) => {
    const [expenses, setExpenses] = useState([{ selectedImage: null, plateNumber: '' }]);

    const OpenGallery = (index) => {
        const options = {
            title: 'Image Picker',
            mediaType: 'photo',
            quality: 0.5,
        };
        launchImageLibrary(options, response => {
            if (!response.didCancel && response.assets) {
                const newExpenses = [...expenses];
                newExpenses[index].selectedImage = response.assets[0].uri;
                setExpenses(newExpenses);
                console.log('Response.assets', response.assets);
            }
        });
    };

    const addExpense = () => {
        setExpenses([...expenses, { selectedImage: null, plateNumber: '' }]);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header
                back
                title={"Trip Expense"}
            />
            <ScrollView>
                {expenses.map((expense, index) => (
                    <>
                    <View
                        key={index}
                        style={{
                           
                            // alignItems: 'center',
                            marginRight: 24,
                            marginTop: 20,
                        }}>
                            <View style={{ flexDirection: 'row',
                             alignItems: 'center',
                            justifyContent: 'space-between',}}>
                        <Input
                            width={widthPercentageToDP(70)}
                            value={expense.plateNumber}
                            onChangeText={txt => {
                                const newExpenses = [...expenses];
                                newExpenses[index].plateNumber = txt;
                                setExpenses(newExpenses);
                            }}
                            validation={'*'}
                            title={'Price'}
                            placeholder="Enter Price"
                        />
                        <TouchableOpacity onPress={() => OpenGallery(index)}>
                            <Image source={expense.selectedImage ? { uri: expense.selectedImage } : IMAGES.camera1} style={{ height: heightPercentageToDP(6), width: heightPercentageToDP(6), top: 7, borderRadius: 7 }} />
                        </TouchableOpacity>
                    </View>
                    <Input
                    // value={year}
                    // onChangeText={txt => {
                    //     setYear(txt);
                    //     setYearError(''); // Clear error when typing
                    // }}
                    validation={'*'}
                    title={'Description'}
                    placeholder="Type here..."
                    // error={yearError}
                    width={widthPercentageToDP('85')}
                />
                    </View>
                   
                    </>
                ))}
             
            </ScrollView>
            <TouchableOpacity onPress={addExpense} 
                // style={{ marginTop: 20, alignSelf: 'center' }}
                style={{ position: 'absolute', bottom: RFValue(90), alignSelf: 'center' }}
                >
                    <Text style={{ fontSize: RFValue(20), color: Colors.primary }}>+ Add Expense</Text>
                </TouchableOpacity>

            <View style={{ position: 'absolute', bottom: RFValue(20), alignSelf: 'center' }}>
                <CustomButton onPress={() => navigation.navigate("Home")} title={'Delivery Complete'} width={widthPercentageToDP('85')} />
            </View>
        </SafeAreaView>
    )
}

export default Expense

const styles = StyleSheet.create({})