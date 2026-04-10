'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/stores/hook';

import { Button, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { findCategorys, updateCategory } from '@/stores/slices/categorysSlice';

const CategorySelectedItem = React.memo(({ categoryItem, onUpdate }) => {
    const [category, setCategory] = useState({
        ...categoryItem,
    });

    useEffect(() => {
        setCategory({
            ...categoryItem,
        });
    }, [categoryItem]);

    const onChangeHandler = (e) => {
        const { name, value } = e.target;

        setCategory({
            ...category,
            [name]: value,
        });
    };

    return (
        <div className="flex flex-col">
            <div className="flex justify-end">
                <Button
                    variant="outlined"
                    onClick={() => {
                        onUpdate(category);
                    }}
                >
                    수정
                </Button>
            </div>

            <div className="pt-4">
                <TextField
                    name="seq"
                    label="카테고리 순번"
                    variant="outlined"
                    value={category.seq}
                    disabled
                />
            </div>

            <div className="pt-4">
                <TextField
                    name="name"
                    label="카테고리명"
                    variant="outlined"
                    value={category.name}
                    onChange={onChangeHandler}
                    required
                />
            </div>
            <div className="pt-4">
                <InputLabel id="openYn">오픈 여부</InputLabel>
                <Select
                    id="openYn"
                    value={category.openYn}
                    label="오픈 여부"
                    name={'openYn'}
                    onChange={onChangeHandler}
                    required
                >
                    <MenuItem value={'Y'}>열기</MenuItem>
                    <MenuItem value={'N'}>닫기</MenuItem>
                </Select>
            </div>
            <div className="pt-4">
                <InputLabel id="useYn">사용 여부</InputLabel>
                <Select
                    id="useYn"
                    value={category.useYn}
                    label="사용 여부"
                    name={'useYn'}
                    onChange={onChangeHandler}
                    required
                >
                    <MenuItem value={'Y'}>사용</MenuItem>
                    <MenuItem value={'N'}>미사용</MenuItem>
                </Select>
            </div>
        </div>
    );
});

const CategorysRight = () => {
    const dispatch = useAppDispatch();

    const { category } = useAppSelector((state) => state.categorys);

    const onUpdate = useCallback(
        async (updateCategoryData) => {
            //console.log()
            await dispatch(
                updateCategory({
                    ...updateCategoryData,
                })
            );

            await dispatch(findCategorys());
        },
        [dispatch]
    );

    return (
        <div className="w-full m-5">
            <div className="w-full flex flex-row">
                <div className="w-full flex justify-center items-center">
                    카테고리 내용
                </div>
            </div>
            <div className="pt-10">
                {category && (
                    <CategorySelectedItem
                        categoryItem={category}
                        onUpdate={onUpdate}
                    />
                )}
            </div>
        </div>
    );
};

export default React.memo(CategorysRight);
