import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';
// import jwt from 'jsonwebtoken';
const AdminHeader = () => {
  const navigation = useNavigation();

  const [showLogout, setShowLogout] = React.useState(false);
  const [myuserData, setUserData] = React.useState('');

  // console.log(myuserData);


AsyncStorage.getItem('token')
  .then((token) => {
    if (token) {
      const parsedToken = JSON.parse(token); // <-- parse the JSON string
      // console.log('this is mytoken dashboard', parsedToken);
      // console.log(parsedToken.isAdmin); // now this works
      setUserData(parsedToken.isAdmin);
    } else {
      console.log('No token found');
    }
  })
  .catch((error) => {
    console.log('Error reading token', error);
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setShowLogout(!showLogout)}>
        <Image
          source={{uri: 'https://cdn-icons-png.flaticon.com/128/17/17004.png'}}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text>
        {' '}
        Hello,{' '}
        <Text style={{fontWeight: 'bold'}}>
          {myuserData==='true' ? 'Admin':'Agent' }
        </Text>{' '}
      </Text>
      <View
        style={{
          position: 'absolute',
          right: 50,
          top: 80,
          cursor: 'pointer',
          padding: 5,
          backgroundColor: '#fff',
          borderRadius: 5,
          borderWidth: 1,
          borderColor: '#ccc',
          zIndex: 100,
          display: showLogout ? 'flex' : 'none',
        }}>
        <Pressable
          onPress={async () => {
            await AsyncStorage.removeItem('token');
            navigation.navigate('Login');
          }}>
          <Text style={{color: 'red', fontWeight: 'bold'}}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default AdminHeader;

const styles = StyleSheet.create({
  logo: {
    width: 40,
    height: 30,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 10,
    paddingTop: 40,
    backgroundColor: '#f0f0f0',
    borderBlockEndColor: '#ccc',
    borderBottomWidth: 1,
  },
});
