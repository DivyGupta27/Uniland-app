import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useRoute, useNavigation} from '@react-navigation/native';
import mydata from '../../utils/data';
import AdminHeader from './AdminHeader';
const EditAppointment = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {id} = route.params;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile_no: '',
    propertyId: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
    Payment: '',
    amount: '',
    Address: '',
    orderid: '',
    paymentId: '',
    signature: '',
    assigned: '',
  });

  const [agents, setAgents] = useState([]);

  // Fetch agents
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await fetch(
          `http://${mydata.BASE_URL}/api/admin/getagents`,
        );
        const data = await response.json();
        if (Array.isArray(data.myagent)) setAgents(data.myagent);
      } catch (error) {
        console.error('Error fetching agents:', error);
      }
    };
    fetchAgents();
  }, []);

  // Fetch appointment data
  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await fetch(
          `http://${mydata.BASE_URL}/api/admin/getappointment/${id}`,
        );
        const data = await res.json();
        if (data?.myappointment) {
          const appoin = data.myappointment;
          setFormData({
            name: appoin.name || '',
            email: appoin.email || '',
            mobile_no: appoin.mobile_no || '',
            propertyId: appoin.propertyId || '',
            preferredDate: appoin.preferredDate || '',
            preferredTime: appoin.preferredTime || '',
            message: appoin.message || '',
            Payment: appoin.Payment || '',
            amount: appoin.amount || '',
            Address: appoin.Address || '',
            orderid: appoin.orderid || '',
            paymentId: appoin.paymentId || '',
            signature: appoin.signature || '',
            assigned: appoin.assigned || '',
          });
        }
      } catch (err) {
        console.error('Failed to fetch appointment:', err);
      }
    };
    fetchAppointment();
  }, [id]);

  const handleChange = (key, value) => {
    setFormData({...formData, [key]: value});
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(
        `http://${mydata.BASE_URL}/api/admin/editappointment/${id}`,
        {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(formData),
        },
      );

      if (!res.ok) throw new Error('Failed to update appointment');

      Alert.alert('Success', 'Appointment updated successfully!');
      navigation.navigate('Appointments'); // adjust route name
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to update appointment.');
    }
  };

  return (
    <>
      <AdminHeader />
      <ScrollView style={styles.container}>
        <View style={styles.breadcrumb}>
          <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
            <Text style={styles.linkText}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
            <Text style={styles.linkText}> / Appointments</Text>
          </TouchableOpacity>
          <Text style={styles.currentPage}> / Edit Appointments</Text>
        </View>
        <Text style={styles.heading}>Edit Appointment</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.name}
          editable={false}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.email}
          editable={false}
        />

        <Text style={styles.label}>Mobile</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.mobile_no}
          editable={false}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.Address}
          editable={false}
        />

        <Text style={styles.label}>Preferred Date</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.preferredDate}
          editable={false}
        />

        <Text style={styles.label}>Property ID</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.propertyId}
          editable={false}
        />

        <Text style={styles.label}>Preferred Time</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.preferredTime}
          editable={false}
        />

        <Text style={styles.label}>Order ID</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.orderid}
          editable={false}
        />

        <Text style={styles.label}>Payment ID</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.paymentId}
          editable={false}
        />

        <Text style={styles.label}>Assign Agent</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={formData.assigned}
            onValueChange={val => handleChange('assigned', val)}>
            <Picker.Item label="Assign an Agent" value="" />
            {agents.map((agent, index) => (
              <Picker.Item key={index} label={agent.name} value={agent.name} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Payment</Text>
        <TextInput
          style={[styles.input, {backgroundColor: '#e0e0e0'}]}
          value={formData.Payment}
          editable={false}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Update Information</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, backgroundColor: '#f9f6f0'},
  heading: {fontSize: 24, fontWeight: 'bold', marginVertical: 20,},
  label: {fontSize: 16, marginTop: 10},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginTop: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginTop: 5,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#aa8453',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {color: '#fff', fontWeight: 'bold',},
  breadcrumb: {flexDirection: 'row', alignItems: 'center'},
  linkText: {color: '#333', fontSize: 16},
  currentPage: {color: '#b5895d', fontWeight: 'bold', fontSize: 16},
});

export default EditAppointment;
