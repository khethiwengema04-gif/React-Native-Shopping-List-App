
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { RootState, AppDispatch } from '../redux/store';
import { setItems } from '../redux/shoppingSlice';
import {
    loadShoppingItems,
    saveShoppingItems,
} from '../redux/storage';

export default function ShoppingPersistence() {
    const dispatch = useDispatch<AppDispatch>();

    const items = useSelector(
        (state: RootState) => state.shopping.items
    );

    const isLoaded = useSelector(
        (state: RootState) => state.shopping.isLoaded
    );

    // Load saved items when the app opens
    useEffect(() => {
        const loadItems = async () => {
            const savedItems = await loadShoppingItems();
            dispatch(setItems(savedItems));
        };

        loadItems();
    }, [dispatch]);


}
