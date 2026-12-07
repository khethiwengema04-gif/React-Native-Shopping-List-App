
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