import { List } from '@mui/material';
import React, { useCallback } from 'react';
import ItemsListItem from './ItemsListItem';
import { useAppSelector, useAppDispatch } from '@/stores/hook';

import { findItem, setSelectItemId } from '@/stores/slices/itemsSlice';

const ItemsList = () => {
    const dispatch = useAppDispatch();

    const { items, selectItemId } = useAppSelector((state) => state.items);

    const { selectCategoryId } = useAppSelector((state) => state.categorys);

    const onItemClickHandler = useCallback(
        async (categoryId, itemId) => {
            //console.log(categoryId, itemId);

            await dispatch(
                setSelectItemId({
                    selectItemId: itemId,
                })
            );
            // findItem
            await dispatch(
                findItem({
                    categoryId: categoryId,
                    itemId: itemId,
                })
            );
        },
        [dispatch]
    );

    return (
        <div className="pt-10">
            <div className="h-96 overflow-y-scroll">
                <List
                    sx={{
                        width: '100%',
                        maxWidth: 360,
                        bgcolor: 'background.paper',
                    }}
                >
                    {items &&
                        items.map((item) => {
                            return (
                                <ItemsListItem
                                    key={item.itemId}
                                    name={item.name}
                                    id={item.itemId}
                                    onClick={onItemClickHandler}
                                    selectItemId={selectItemId}
                                    selectCategoryId={selectCategoryId}
                                />
                            );
                        })}
                </List>
            </div>
        </div>
    );
};

export default React.memo(ItemsList);
