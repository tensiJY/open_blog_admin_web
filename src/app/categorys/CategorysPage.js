'use client';
import React, { useEffect, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/stores/hook';

import CategorysLeft from './CategorysLeft';
import CategorysRight from './CategorysRight';
import {
    findCategory,
    findCategorys,
    resetCategorys,
    setSelectCategoryId,
} from '@/stores/slices/categorysSlice';
import { Grid } from '@mui/material';

const CategorysPage = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(findCategorys());
    }, [dispatch]);

    useEffect(() => {
        return () => {
            dispatch(resetCategorys());
        };
    }, [dispatch]);

    const { categorys, selectCategoryId } = useAppSelector(
        (state) => state.categorys
    );

    const onCategoryClickHandler = useCallback(
        async (id) => {
            await dispatch(
                setSelectCategoryId({
                    selectCategoryId: id,
                })
            );

            await dispatch(
                findCategory({
                    categoryId: id,
                })
            );
        },
        [dispatch]
    );

    return (
        <>
            <Grid item xs={6} md={6}>
                <CategorysLeft
                    onClick={onCategoryClickHandler}
                    selectCategoryId={selectCategoryId}
                    isSaveForm={true}
                    categorys={categorys}
                    title={'카테고리 등록'}
                />
            </Grid>
            <Grid item xs={6} md={6}>
                <CategorysRight />
            </Grid>
        </>
    );
};

export default CategorysPage;
