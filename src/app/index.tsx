
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';

import {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} from '../redux/shoppingSlice';

import { ShoppingItem } from '../types/ShoppingItem';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const items = useSelector(
    (state: RootState) => state.shopping.items
  );

  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('1');

  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editQuantity, setEditQuantity] = useState('1');

  // Add a new shopping item
  const handleAddItem = () => {
    if (!itemName.trim()) {
      Alert.alert('Error', 'Please enter an item name.');
      return;
    }

    const amount = Number(quantity);

    if (!Number.isInteger(amount) || amount < 1) {
      Alert.alert('Error', 'Quantity must be a whole number greater than 0.');
      return;
    }

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: itemName.trim(),
      quantity: amount,
      purchased: false,
    };

    dispatch(addItem(newItem));

    setItemName('');
    setQuantity('1');

    Alert.alert('Success', 'Item added to your shopping list!');
  };

  // Open the edit popup
  const handleEdit = (item: ShoppingItem) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditQuantity(item.quantity.toString());
  };

  // Save edited item
  const handleSaveEdit = () => {
    if (!editingItem) return;

    if (!editName.trim()) {
      Alert.alert('Error', 'Please enter an item name.');
      return;
    }

    const amount = Number(editQuantity);

    if (!Number.isInteger(amount) || amount < 1) {
      Alert.alert('Error', 'Quantity must be a whole number greater than 0.');
      return;
    }

    dispatch(editItem({
      ...editingItem,
      name: editName.trim(),
      quantity: amount,
    }));

    setEditingItem(null);

    Alert.alert('Success', 'Item updated successfully!');
  };

  // Delete an item
  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteItem(id));
            Alert.alert('Deleted', 'Item removed from your list.');
          },
        },
      ]
    );
  };

// Display each shopping item
