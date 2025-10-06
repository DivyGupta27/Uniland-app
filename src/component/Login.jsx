import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {jwtDecode} from 'jwt-decode';
import React, {useState} from 'react';
import mydata from '../../utils/data';

const Login = ({navigation}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = async () => {
    const {email, password} = formData;
    
    // Basic validation
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch(
        `http://${mydata.BASE_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({email, password}),
        },
      );

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', data.message || 'User successfully logged in');
        
        // ✅ Decode the token and store the decoded data
        const decodedToken = jwtDecode(data.token);
        await AsyncStorage.setItem('token', JSON.stringify(decodedToken));
        
        // console.log('Stored decoded token:', decodedToken);
        
        setFormData({
          email: '',
          password: '',
        });
        
        navigation.navigate('Dashboard');
      } else {
        Alert.alert('Error', data.message || 'Login failed!');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Network error! Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../public/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.innerbox}>
        <View style={{flexDirection: 'column', alignItems: 'center'}}>
          <Text style={{fontSize: 25, fontWeight: '700', marginBottom: 20}}>
            User Login
          </Text>
        </View>
        
        <View style={{marginBottom: 20}}>
          <Text>Email</Text>
          <TextInput
            placeholder="Enter your email"
            style={styles.inputstyle}
            value={formData.email}
            onChangeText={text => handleChange('email', text)}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>
        
        <View style={{marginBottom: 20}}>
          <Text>Password</Text>
          <TextInput
            placeholder="Enter your password"
            style={styles.inputstyle}
            value={formData.password}
            onChangeText={text => handleChange('password', text)}
            secureTextEntry={true}
            autoCapitalize="none"
          />
        </View>
        
        <View>
          <TouchableOpacity 
            onPress={handleSubmit} 
            disabled={loading}
            style={[styles.signinbtn, loading && styles.disabledBtn]}
          >
            <Text style={styles.signinbtnText}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={{marginTop: 20, flexDirection: 'row'}}>
          <Text>
            Don't have an account?
            <Text
              onPress={() => navigation.navigate('Signup')}
              style={{color: '#aa8453'}}>
              {' '}
              Click here
            </Text>
          </Text>
        </View>
        
        <Text
          onPress={() => navigation.navigate('HomeTab')}
          style={{
            color: '#aa8453',
            marginTop: 20,
            textDecorationLine: 'underline',
          }}>
          Go to Home Page
        </Text>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  innerbox: {
    height: '50%',
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: '#cfc8beff',
    flexDirection: 'column',
    gap: 0,
  },
  inputstyle: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    borderRadius: 5,
  },
  signinbtn: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: 'black',
    borderRadius: 5,
    alignItems: 'center',
  },
  signinbtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  disabledBtn: {
    backgroundColor: '#666',
  },
  logo: {
    width: 120,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10,
    justifyContent: 'center',
  },
});