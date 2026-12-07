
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

