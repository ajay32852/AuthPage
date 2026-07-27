import React, { useState, useEffect } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getParkingLots } from '../Services/allAPI'; // Adjust the import path as necessary

const ScreenOne = () => {
  const [parkingLots, setParkingLots] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem('token'); // Fetch token from AsyncStorage
        const response = await getParkingLots({ token }); // Call the API with the token
        console.warn("Result"+response.data);
        if (response && response.data) {
          setParkingLots(response.data);
        } else {
          console.error('No data found');
        }
      } catch (error) {
        console.error('Error fetching parking lots:', error);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.lotname}</Text>
      <Text style={styles.location}>{item.location}</Text>
      <Text style={styles.spaces}>Available Spaces: {item.availablespaces}</Text>
    </View>
  );

  return (
    <FlatList
      data={parkingLots}
      renderItem={renderItem}
      keyExtractor={(item) => item.parkinglotid.toString()}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    fontSize: 16,
    color: '#888',
  },
  spaces: {
    fontSize: 14,
    color: '#666',
  },
});

export default ScreenOne;