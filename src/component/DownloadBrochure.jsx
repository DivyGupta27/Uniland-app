import React from 'react';
import { View, Button, Platform, Alert } from 'react-native';

// Check if RNFetchBlob is available
let RNFetchBlob = null;
try {
  RNFetchBlob = require('rn-fetch-blob');
} catch (error) {
  console.warn('RNFetchBlob not available:', error);
}

const DownloadPDF = () => {
  const downloadPDF = async () => {
    // Check if RNFetchBlob is available
    if (!RNFetchBlob) {
      Alert.alert('Error', 'File system not available. Please check RNFetchBlob installation.');
      return;
    }

    try {
      const { config, fs } = RNFetchBlob;
      
      // Check if fs.dirs exists
      if (!fs || !fs.dirs) {
        Alert.alert('Error', 'File system directories not available');
        return;
      }

      // Get the appropriate directory with fallbacks
      let downloadDir;
      if (Platform.OS === 'ios') {
        downloadDir = fs.dirs.DocumentDir || fs.dirs.MainBundleDir;
      } else {
        downloadDir = fs.dirs.DownloadDir || fs.dirs.DocumentDir || fs.dirs.SDCardDir;
      }

      if (!downloadDir) {
        Alert.alert('Error', 'No suitable download directory found');
        return;
      }

      const fileName = 'document.pdf';
      const filePath = `${downloadDir}/${fileName}`;

      const options = {
        fileCache: true,
        path: filePath,
        addAndroidDownloads: Platform.OS === 'android' ? {
          useDownloadManager: true,
          notification: true,
          path: filePath,
          description: 'PDF Download',
        } : undefined,
      };

      config(options)
        .fetch('GET', 'http://192.168.1.19:3000/download-pdf')
        .then((res) => {
          Alert.alert('Success', `PDF downloaded to: ${res.path()}`);
        })
        .catch((error) => {
          console.error('Download error:', error);
          Alert.alert('Error', 'Failed to download PDF');
        });

    } catch (error) {
      console.error('Unexpected error:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Button 
        title="Download PDF" 
        onPress={downloadPDF} 
      />
    </View>
  );
};

export default DownloadPDF;