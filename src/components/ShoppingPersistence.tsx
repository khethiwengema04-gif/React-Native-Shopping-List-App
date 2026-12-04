
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    saveShoppingItems
} from '../redux/storage';
import { AppDispatch, RootState } from '../redux/store';

export default function ShoppingPersistence() {
    const dispatch = useDispatch<AppDispatch>();

    const items = useSelector(
        (state: RootState) => state.shopping.items
    );

    const isLoaded = useSelector(
        (state: RootState) => state.shopping.isLoaded
    );


    // Save items whenever the list changes
    useEffect(() => {
        if (isLoaded) {
            saveShoppingItems(items).catch(error => {
                console.log('Could not save shopping list:', error);
            });
        }
    }, [items, isLoaded]);

    return null;
}
