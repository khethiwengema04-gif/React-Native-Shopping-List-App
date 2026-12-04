
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem } from '../types/ShoppingItem';

type ShoppingState = {
    items: ShoppingItem[];
    isLoaded: boolean;
};

const initialState: ShoppingState = {
    items: [],
    isLoaded: false,
};

const shoppingSlice = createSlice({
    name: 'shopping',
    initialState,
    reducers: {
        setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
            state.items = action.payload;
            state.isLoaded = true;
        },

        addItem: (state, action: PayloadAction<ShoppingItem>) => {
            state.items.push(action.payload);
        },

        editItem: (state, action: PayloadAction<ShoppingItem>) => {
            const index = state.items.findIndex(
                item => item.id === action.payload.id
            );

            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },

        deleteItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            );
        },

        togglePurchased: (state, action: PayloadAction<string>) => {
            const item = state.items.find(
                item => item.id === action.payload
            );

            if (item) {
                item.purchased = !item.purchased;
            }
        },
    },
});

export const {
    setItems,
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
