import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { DealContext } from '../context/DealContext';

export default function RestaurantPostScreen({ navigation }) {
  const { addDeal } = useContext(DealContext);
  const [itemName, setItemName] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [durationHours, setDurationHours] = useState('2');

  const handlePost = () => {
    if (!itemName || !originalPrice || !discountPrice || !durationHours) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    const newDeal = {
      restaurantName: 'My Restaurant (Demo)',
      itemName,
      originalPrice: parseFloat(originalPrice),
      discountPrice: parseFloat(discountPrice),
      expiryTime: new Date(Date.now() + 1000 * 60 * 60 * parseFloat(durationHours)),
      distance: 0.0, // Because they are at the restaurant
      availableStock: 20,
    };

    addDeal(newDeal);
    Alert.alert("Success", "Flash Deal Posted!");
    setItemName('');
    setOriginalPrice('');
    setDiscountPrice('');
    setDurationHours('2');
    
    navigation.navigate('User Deals'); // Go back to tabs
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Post a Flash Deal</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Item Name</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. Sushi Platter" 
          value={itemName}
          onChangeText={setItemName}
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.formGroup, {flex: 1, marginRight: 8}]}>
          <Text style={styles.label}>Original Price ($)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="0.00" 
            keyboardType="decimal-pad"
            value={originalPrice}
            onChangeText={setOriginalPrice}
          />
        </View>
        <View style={[styles.formGroup, {flex: 1, marginLeft: 8}]}>
          <Text style={styles.label}>Discount Price ($)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="0.00" 
            keyboardType="decimal-pad"
            value={discountPrice}
            onChangeText={setDiscountPrice}
          />
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Duration (Hours)</Text>
        <TextInput 
          style={styles.input} 
          placeholder="2" 
          keyboardType="decimal-pad"
          value={durationHours}
          onChangeText={setDurationHours}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handlePost}>
        <Text style={styles.buttonText}>Post Flash Deal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8F9FA'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#343A40',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
