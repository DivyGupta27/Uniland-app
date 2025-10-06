import {Image, Pressable, StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import decodeToken from '../decode';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Navbar = () => {
  const [myuserData, setUserData] = useState();
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  
  AsyncStorage.getItem('token')
  .then((token) => {
    if (token) {
      const parsedToken = JSON.parse(token); // <-- parse the JSON string
      console.log('this is mytoken dashboard', parsedToken);
      console.log(parsedToken.isAdmin); // now this works
      setUserData(parsedToken.id);
    } else {
      console.log('No token found');
    }
  })
  .catch((error) => {
    console.log('Error reading token', error);
  });

  // console.log('this in my token'+ myuserData);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.navigate('HomeTab')}>
        <Image
          source={require('../../public/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Pressable>

      <Pressable 
        onPress={() => {
          if (myuserData == null) {
            navigation.navigate('Login');
          } else {
            navigation.navigate('Dashboard');
          }
        }}>
        <Image
          source={require('../../public/loginicon.png')}
          style={styles.loginIcon}
          resizeMode="contain"
        />
      </Pressable>
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'black',
    height: 70,
    paddingHorizontal: 15,
    paddingTop: 45,
    paddingBottom: 20,
  },
  logo: {
    width: 120,
    height: 80,
  },
  loginIcon: {
    width: 30,
    height: 30,
  },
});