
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';

import {
  addItem,
  deleteItem,
  editItem,
  togglePurchased,
} from '../redux/shoppingSlice';

import { SafeAreaView } from 'react-native-safe-area-context';
import { ShoppingItem } from '../types/ShoppingItem';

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
  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View style={styles.itemCard}>
      <TouchableOpacity
        style={[
          styles.checkbox,
          item.purchased && styles.checkedBox,
        ]}
        onPress={() => dispatch(togglePurchased(item.id))}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as purchased`}
      >
        {item.purchased && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </TouchableOpacity>

      <View style={styles.itemDetails}>
        <Text
          style={[
            styles.itemName,
            item.purchased && styles.purchasedText,
          ]}
        >
          {item.name}
        </Text>

        <Text style={styles.quantity}>
          Quantity: {item.quantity}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => handleEdit(item)}
      >
        <Text style={styles.buttonText}>Edit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  const purchasedCount = items.filter(item => item.purchased).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Shopping List 🛒</Text>
        <Text style={styles.subtitle}>
          Organise your shopping with ease!
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter item name..."
          value={itemName}
          onChangeText={setItemName}
        />

        <TextInput
          style={styles.quantityInput}
          placeholder="Qty"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="number-pad"
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddItem}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Total items: {items.length}
        </Text>

        <Text style={styles.summaryText}>
          Purchased: {purchasedCount}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Your shopping list is empty. Add your first item!
          </Text>
        }
      />

      <Modal
        visible={editingItem !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setEditingItem(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Shopping Item</Text>

            <TextInput
              style={styles.modalInput}
              placeholder="Item name"
              value={editName}
              onChangeText={setEditName}
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Quantity"
              value={editQuantity}
              onChangeText={setEditQuantity}
              keyboardType="number-pad"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditingItem(null)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveEdit}
              >
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 25,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#208A7A',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
  },
