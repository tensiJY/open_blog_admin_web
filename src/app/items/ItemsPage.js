'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/stores/hook';

import {
    findCategorys,
    resetCategorys,
    setSelectCategoryId,
} from '@/stores/slices/categorysSlice';
import CategorysLeft from '../categorys/CategorysLeft';
import { findItems, removeItem, resetItems } from '@/stores/slices/itemsSlice';
import ItemsCenter from './ItemsCenter';
import ItemsRight from './ItemsRight';
import { Grid } from '@mui/material';

const ItmesPage = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        return () => {
            dispatch(resetCategorys());
            dispatch(resetItems());
        };
    }, [dispatch]);

    useEffect(() => {
        dispatch(findCategorys());
    }, [dispatch]);

    const { categorys, selectCategoryId } = useAppSelector(
        (state) => state.categorys
    );

    const { item } = useAppSelector((state) => state.items);

    const onCategoryClickHandler = useCallback(
        async (id) => {
            await dispatch(
                setSelectCategoryId({
                    selectCategoryId: id,
                })
            );

            await dispatch(
                findItems({
                    categoryId: id,
                })
            );

            await dispatch(removeItem());
        },
        [dispatch]
    );

    return (
        <>
            <Grid item xs={4} md={4}>
                <CategorysLeft
                    onClick={onCategoryClickHandler}
                    selectCategoryId={selectCategoryId}
                    isSaveForm={false}
                    categorys={categorys}
                    title={'카테고리'}
                />
            </Grid>

            <Grid item xs={4} md={4}>
                {selectCategoryId && <ItemsCenter />}
            </Grid>

            <Grid item xs={4} md={4}>
                {item && <ItemsRight />}
            </Grid>
        </>
    );
};

export default ItmesPage;
