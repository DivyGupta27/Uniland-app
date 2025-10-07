import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  PermissionsAndroid,
  Platform,
  Linking,
} from "react-native";
import Geolocation from "react-native-geolocation-service";
import mydata from '../../utils/data';
import { useNavigation } from "@react-navigation/native";
import AdminHeader from "./AdminHeader";

const BASE_URL = 'http://' + mydata.BASE_URL;

const AddLocation = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({ location: "" });

  const handleChange = (value) => {
    setFormData({ location: value });
  };

  const fetchLocation = async () => {
    try {
      // Android: request location permission
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "This app needs access to your location",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          return Alert.alert("Permission Denied", "Cannot access location");
        }
      } else if (Platform.OS === "ios") {
        // iOS: request permission via built-in method
        const auth = await Geolocation.requestAuthorization("whenInUse");
        if (auth !== "granted") {
          return Alert.alert("Permission Denied", "Cannot access location");
        }
      }

      // Get current position
      Geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData({ location: `${latitude}, ${longitude}` });
        },
        (error) => {
          console.log(error.code, error.message);
          if (error.code === 2) {
            // GPS is off
            Alert.alert(
              'GPS Disabled',
              'Please enable GPS/location services.',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Open Settings', onPress: () => Linking.openSettings() },
              ]
            );
          } else {
            Alert.alert('Error', 'Unable to fetch location.');
          }
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while fetching location.');
    }
  };

  const handleSubmit = async () => {
    if (!formData.location.trim()) {
      Alert.alert("Validation Error", "Please enter a location");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/admin/addlocation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert("Success", result.message || "Location added successfully");
        setFormData({ location: "" });
      } else {
        Alert.alert("Error", result.message || "Failed to add location");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Alert.alert("Error", error.message || "Something went wrong");
    }
  };

  return (
    <>
      <AdminHeader />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.breadcrumb}>
          <Text onPress={() => navigation.navigate("Dashboard")} style={styles.link}>
            Dashboard
          </Text>{" "}
          /{" "}
          <Text onPress={() => navigation.navigate("Locations")} style={styles.link}>
            Location
          </Text>{" "}
          / <Text style={styles.active}>Add Location</Text>
        </Text>

        <Text style={styles.pageTitle}>Add Location</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Name of the Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter the Location"
            value={formData.location}
            onChangeText={handleChange}
          />

          <TouchableOpacity style={styles.gpsButton} onPress={fetchLocation}>
            <Text style={styles.buttonText}>Fetch Location using GPS</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Save Location</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f9f6f0", flexGrow: 1 },
  breadcrumb: { color: "#000", marginBottom: 10 },
  link: { color: "#000", fontSize: 16 },
  active: { color: "#aa8453" },
  pageTitle: { fontSize: 24, fontWeight: "bold", color: "#000", marginVertical: 16 },
  form: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", padding: 16, borderRadius: 8 },
  label: { fontSize: 14, color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginVertical: 10 },
  gpsButton: { backgroundColor: "#515457ff", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 10 },
  button: { backgroundColor: "#aa8453", padding: 12, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

export default AddLocation;
