import React, { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Alert,
} from "react-native";
import DatePicker from "react-native-date-picker";
import { useNavigation } from "@react-navigation/native";
import Input from "../componets/input";
import Header from "../componets/header";
import { Colors } from "../constant/colors";
import { IMAGES } from "../constant/images";
import {
    heightPercentageToDP,
    widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import DateInput from "../componets/dateinput";
import Time from "../componets/time";
import api from "../api/apiCall";
import { getData } from "../utils/storeData";
import Loader from "../componets/loder";


const LeaveForm = () => {
    const navigation = useNavigation();
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();
    const [reason, setReason] = useState("");
    const [errors, setErrors] = useState({});
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [loading, setLoding] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!reason) {
            newErrors.reason = "Leave Reason is required";
        }
        if (!startDate) {
            newErrors.startDate = "Start Date is required";
        }
        if (!startTime) {
            newErrors.startTime = "Start Time is required";
        }
        if (!endDate) {
            newErrors.endDate = "End Date is required";
        }
        if (!endTime) {
            newErrors.endTime = "End Time is required";
        }
        return newErrors;
    };

    const handleSubmit = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        HandlePod();
        // Form submission logic
        // navigation.navigate("Home");
    };

    const handleChange = (field, value) => {
        setErrors((prevErrors) => ({ ...prevErrors, [field]: null }));
        switch (field) {
            case 'startDate':
                setStartDate(value);
                break;
            case 'endDate':
                setEndDate(value);
                break;
            case 'startTime':
                setStartTime(value);
                break;
            case 'endTime':
                setEndTime(value);
                break;
            default:
                break;
        }
    };
    const HandlePod = async () => {
        setLoding(true);
        const DriverData = await getData("DriverData");
        console.log("11111");
        const requestData = {
            driverid: DriverData._id,
            token: DriverData.verifytoken,
            startdate: startDate,
            starttime: startTime,
            endtime: endDate,
            enddate: endTime,
            reason: reason,
        };
        console.log('requestData', requestData);

        try {
            const res = await api.leave(requestData);
            // console.log("@@@@@@@@@@@@", requestData);
            console.log("@@@@@@@@@@@@", res.data);
            if (res.data.success) {
                setLoding(false);
                navigation.navigate("Home");
            } else {
                setLoding(false);
                Alert.alert(res.data.message);
            }
        } catch (err) {
            console.log("error", err);
            setLoding(false);
        }
    };
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
            <Header back title="Leave Form" />
            {loading && <Loader />}
            <View style={styles.container}>
                <View style={styles.dateTimeRow}>
                    <DateInput
                        style={{
                            borderColor: errors.startDate ? Colors.red : Colors.gray1,
                        }}
                        title="Start Date"
                        iconSource={IMAGES.date}
                        value={startDate}
                        onChange={(date) => handleChange('startDate', date)}
                        width={149}
                        validation={"*"}
                        error={errors.startDate}
                    />
                    <Time
                        title={"Start Time"}
                        validation={"*"}
                        iconSource={IMAGES.time}
                        width={150}
                        value={startTime}
                        onChange={(time) => handleChange('startTime', time)}
                        error={errors.startTime}
                    />
                </View>
                <View style={styles.dateTimeRow}>
                    <DateInput
                        title="End Date"
                        iconSource={IMAGES.date}
                        value={endDate}
                        onChange={(date) => handleChange('endDate', date)}
                        width={149}
                        validation={"*"}
                        error={errors.endDate}
                    />
                    <Time
                        title={"End Time"}
                        validation={"*"}
                        iconSource={IMAGES.time}
                        width={150}
                        value={endTime}
                        onChange={(time) => handleChange('endTime', time)}
                        error={errors.endTime}
                    />
                </View>
                <Input
                    validation="*"
                    title="Leave Reason"
                    placeholder="Type here...."
                    value={reason}
                    error={errors.reason}
                    onChangeText={(text) => {
                        setReason(text);
                        setErrors((prevErrors) => ({ ...prevErrors, reason: null }));
                    }}
                />
            </View>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: {
        // padding: 20,
        marginTop: 20,
    },
    submitButton: {
        marginTop: 20,
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        position: "absolute",
        bottom: 20,
        width: "90%",
        alignSelf: "center",
    },
    submitButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: "bold",
    },
    formContainer: {
        paddingHorizontal: 0,
        width: wp("100%"),
    },
    dateTimeRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },
    priceImageRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
});

export default LeaveForm;

// import React, { useState } from "react";
// import {
//     SafeAreaView,
//     StyleSheet,
//     View,
//     Text,
//     TouchableOpacity,
// } from "react-native";
// import DatePicker from "react-native-date-picker";
// import { useNavigation } from "@react-navigation/native";
// import Input from "../componets/input";
// import Header from "../componets/header";
// import { Colors } from "../constant/colors";
// import { IMAGES } from "../constant/images";
// import {
//     heightPercentageToDP,
//     widthPercentageToDP as wp,
// } from "react-native-responsive-screen";
// import DateInput from "../componets/dateinput";
// import Time from "../componets/time";

// const LeaveForm = () => {
//     const navigation = useNavigation();
//     const [startDate, setStartDate] = useState(new Date());
//     const [endDate, setEndDate] = useState(new Date());
//     const [isStartDatePickerVisible, setStartDatePickerVisible] = useState(false);
//     const [isEndDatePickerVisible, setEndDatePickerVisible] = useState(false);
//     const [reason, setReason] = useState("");
//     const [errors, setErrors] = useState({});
//     const [startTime, setStartTime] = useState("");
//     const [endTime, setEndTime] = useState("");

//     const validate = () => {
//         const newErrors = {};
//         if (!reason) {
//             newErrors.reason = "Leave Reason is required";
//         } else if (!startDate) {
//             newErrors.startDate = "Start Date is required";
//         } else if (!startTime) {
//             newErrors.startTime = "Start Time is required";
//         } else if (!endDate) {
//             newErrors.endDate = "End Date is required";
//         } else if (!endTime) {
//             newErrors.endTime = "End Time is required";
//         }
//         return newErrors;
//     };

//     const handleSubmit = () => {
//         const validationErrors = validate();
//         if (Object.keys(validationErrors).length > 0) {
//             setErrors(validationErrors);
//             return;
//         }
//         // Add your form submission logic here
//         navigation.navigate("Home");
//     };

//     return (
//         <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//             <Header back title="Leave Form" />
//             <View style={styles.container}>
//                 <View style={styles.dateTimeRow}>
//                     <DateInput
//                         style={{
//                             borderColor: errors.startDate ? Colors.red : Colors.gray1,
//                         }}
//                         title="Start Date"
//                         iconSource={IMAGES.date}
//                         value={startDate.toLocaleDateString()}
//                         onChange={(date) => handleChange('startDate', date)}
//                         width={149}
//                         validation={"*"}
//                         error={errors.startDate}
//                     />

//                     <Time
//                         title={"Start Time"}
//                         validation={"*"}
//                         iconSource={IMAGES.time}
//                         width={150}
//                     />
//                     {/* </View> */}
//                 </View>
//                 <View style={styles.dateTimeRow}>
//                     <DateInput
//                         title="End Date"
//                         iconSource={IMAGES.date}
//                         value={endDate.toLocaleDateString()}
//                         onChange={(date) => handleChange('endDate', date)}
//                         width={149}
//                         validation={"*"}
//                         error={errors.endDate}
//                     />

//                     <Time
//                         title={"End Time"}
//                         validation={"*"}
//                         iconSource={IMAGES.time}
//                         width={150}
//                     />
//                 </View>

//                 <Input
//                     validation="*"
//                     title="Leave Reason"
//                     placeholder="Type here...."
//                     value={reason}
//                     // onChangeText={setReason}
//                     error={errors.reason}
//                     onChangeText={(text) => {
//                         setReason(text);
//                         setErrors((prevErrors) => ({ ...prevErrors, reason: null }));
//                     }}
//                 />
//             </View>
//             <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//                 <Text style={styles.submitButtonText}>Submit</Text>
//             </TouchableOpacity>
//         </SafeAreaView>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         // padding: 20,
//         marginTop: 20,
//     },
//     submitButton: {
//         marginTop: 20,
//         backgroundColor: Colors.primary,
//         padding: 15,
//         borderRadius: 10,
//         alignItems: "center",
//         position: "absolute",
//         bottom: 20,
//         width: "90%",
//         alignSelf: "center",
//     },
//     submitButtonText: {
//         color: Colors.white,
//         fontSize: 16,
//         fontWeight: "bold",
//     },
//     formContainer: {
//         paddingHorizontal: 0,
//         width: wp("100%"),
//     },
//     dateTimeRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 20,
//     },
//     priceImageRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//     },
// });

// export default LeaveForm;
