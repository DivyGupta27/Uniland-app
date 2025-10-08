import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Pagination from './Pagination';
import AdminHeader from './AdminHeader';
import {useNavigation} from '@react-navigation/native';
import mydata from '../../utils/data';

const Appointments = () => {
  const navigation = useNavigation();
  const [appointments, setAppointments] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageData, setPageData] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(mydata.pages);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://${mydata.BASE_URL}/api/admin/getappointment`,
      );
      const data = await response.json();

      const list = data.myappointment || [];
      setAppointments(list);
      setFilteredData(list);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  // Live Search
  useEffect(() => {
    if (search.trim() === '') {
      setFilteredData(appointments);
    } else {
      const results = appointments.filter(item =>
        Object.values(item)
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
      setFilteredData(results);
    }
  }, [search, appointments]);

  const deleteAppointment = async id => {
    try {
      const response = await fetch(
        `http://${mydata.BASE_URL}/api/admin/deleteappointment/${id}`,
        {method: 'DELETE'},
      );

      if (response.ok) {
        const updated = filteredData.filter(item => item._id !== id);
        setAppointments(prev => prev.filter(item => item._id !== id));
        setFilteredData(updated);
        setIsDeleteModalOpen(false);
        Alert.alert('Success', 'Appointment deleted successfully!');
      } else {
        Alert.alert('Error', 'Failed to delete appointment');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <>
      <AdminHeader />
      <View style={styles.container}>
        {/* Breadcrumb */}
        <View style={styles.breadcrumb}>
          <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
            <Text style={styles.linkText}>Dashboard</Text>
          </TouchableOpacity>
          <Text style={styles.currentPage}> / Appointments</Text>
        </View>

        {/* Header Title */}
        <Text style={styles.title}>Appointments</Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search..."
            style={styles.input}
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity style={styles.searchBtn}>
            <Icon name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#aa8453" style={{marginTop: 20}} />
        ) : (
          <>
            {/* Table Header */}
            <ScrollView horizontal>
              <View>
                <View style={styles.tableHeader}>
                  <Text style={[styles.headerCell, {width: 40}]}>S.No</Text>
                  <Text style={[styles.headerCell, {width: 80}]}>Client</Text>
                  <Text style={[styles.headerCell, {width: 80}]}>Address</Text>
                  <Text style={[styles.headerCell, {width: 120}]}>Phone No</Text>
                  <Text style={[styles.headerCell, {width: 150}]}>
                    Agent Assigned
                  </Text>
                  <Text style={[styles.headerCell, {width: 50}]}>Action</Text>
                </View>

                {/* Table Rows */}
                <ScrollView style={{maxHeight: 350}}>
                  {pageData.length === 0 ? (
                    <Text style={styles.emptyText}>No results found</Text>
                  ) : (
                    pageData.map((item, index) => (
                      <View key={item._id} style={styles.row}>
                        <Text style={[styles.cell, {width: 40}]}>
                          {(currentPage - 1) * itemsPerPage + (index + 1)}
                        </Text>
                        <Text style={[styles.cell, {width: 80}]}>{item.name}</Text>
                        <Text style={[styles.cell, {width: 80}]}>{item.Address}</Text>
                        <Text style={[styles.cell, {width: 120}]}>
                          {item.mobile_no}
                        </Text>
                        <Text style={[styles.cell, {width: 150}]}>
                          {item.assigned}
                        </Text>
                        <View
                          style={[
                            styles.cell,
                            {width: 20, flexDirection: 'row', justifyContent: 'space-around'},
                          ]}>
                          <TouchableOpacity
                            onPress={() =>
                              navigation.navigate('EditAppointment', {id: item._id})
                            }>
                            <Icon name="edit" size={18} color="#b5895d" />
                          </TouchableOpacity>


                        </View>
                      </View>
                    ))
                  )}
                </ScrollView>
              </View>
            </ScrollView>

            {/* Pagination */}
            {filteredData.length > 0 && (
              <Pagination
                data={filteredData}
                itemsPerPage={itemsPerPage}
                onPageChange={(paged, pageNo, perPage) => {
                  setPageData(paged);
                  setCurrentPage(pageNo);
                  setItemsPerPage(perPage);
                }}
              />
            )}
          </>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          transparent
          visible={isDeleteModalOpen}
          animationType="fade"
          onRequestClose={() => setIsDeleteModalOpen(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Delete Appointment</Text>
              <Text style={styles.modalMsg}>
                Are you sure you want to delete this appointment?
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalBtn, {backgroundColor: '#aa8453'}]}
                  onPress={() => deleteAppointment(selectedId)}>
                  <Text style={{color: '#fff'}}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalBtn, {backgroundColor: 'black'}]}
                  onPress={() => setIsDeleteModalOpen(false)}>
                  <Text style={{color: '#fff'}}>No</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </>
  );
};

export default Appointments;

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, backgroundColor: '#f9f6f0'},
  breadcrumb: {flexDirection: 'row', alignItems: 'center'},
  linkText: {color: '#333', fontSize: 16},
  currentPage: {color: '#b5895d', fontWeight: 'bold', fontSize: 16},
  title: {fontSize: 22, fontWeight: 'bold', marginVertical: 15},
  searchBox: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#fff',
    padding: 8,
    alignItems: 'center',
  },
  input: {flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8},
  searchBtn: {
    backgroundColor: '#aa8453',
    padding: 10,
    borderRadius: 5,
    marginLeft: 8,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#b5895d',
    paddingVertical: 10,
  },
  headerCell: {fontWeight: 'bold', color: '#fff', textAlign: 'center'},
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  cell: {color: '#333', textAlign: 'center'},
  emptyText: {textAlign: 'center', padding: 20, color: '#999'},
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '80%',
    padding: 20,
    borderRadius: 8,
  },
  modalTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 10},
  modalMsg: {fontSize: 14, marginBottom: 20, color: '#333'},
  modalActions: {flexDirection: 'row', justifyContent: 'flex-end'},
  modalBtn: {
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
    minWidth: 70,
    alignItems: 'center',
  },
});
