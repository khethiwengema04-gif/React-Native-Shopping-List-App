
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingItem } from '../types/ShoppingItem';

const SHOPPING_KEY = 'shopping_items';

// Save shopping items
export const saveShoppingItems = async (items: ShoppingItem[]) => {
    try {
        await AsyncStorage.setItem(SHOPPING_KEY, JSON.stringify(items));
    } catch (error) {
        console.log('Error saving shopping items:', error);
        throw error;
    }
};

// Load shopping items
export const loadShoppingItems = async (): Promise<ShoppingItem[]> => {
    try {
        const data = await AsyncStorage.getItem(SHOPPING_KEY);

        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.log('Error loading shopping items:', error);
        return [];
    }
};
