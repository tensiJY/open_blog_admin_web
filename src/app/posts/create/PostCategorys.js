import React from 'react';

import {
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
} from '@mui/material';

import { useAppDispatch, useAppSelector } from '@/stores/hook';

import {
    setSelectCategoryId,
    setSelectItemId,
    findItems,
} from '@/stores/slices/postsSlice';

const PostCategorys = () => {
    const dispatch = useAppDispatch();

    const { categorys, selectCategoryId, items, selectItemId } = useAppSelector(
        (state) => state.posts
    );

    const onCategoryChangeHandler = async (e) => {
        const { value } = e.target;

        await dispatch(
            setSelectItemId({
                selectItemId: '',
            })
        );

        await dispatch(
            setSelectCategoryId({
                selectCategoryId: value,
            })
        );

        await dispatch(
            findItems({
                categoryId: value,
            })
        );
    };

    const onItemChangeHandler = async (e) => {
        const { value } = e.target;
        await dispatch(
            setSelectItemId({
                selectItemId: value,
            })
        );
    };

    return (
        <div className="pt-4 ">
            <FormControl sx={{ minWidth: 240 }}>
                <InputLabel id="label-categoryId">카테고리</InputLabel>
                <Select
                    labelId="label-categoryId"
                    id="categoryId"
                    label="카테고리"
                    value={
                        selectCategoryId === null ||
                        selectCategoryId === undefined
                            ? ''
                            : selectCategoryId
                    }
                    onChange={onCategoryChangeHandler}
                >
                    {categorys &&
                        categorys.map((category) => (
                            <MenuItem
                                key={category.categoryId}
                                value={category.categoryId}
                            >
                                {category.name}
                            </MenuItem>
                        ))}
                </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 240 }} className="ml-4">
                <InputLabel id="label-itemId">서브 카테고리</InputLabel>
                <Select
                    labelId="label-itemId"
                    id="itemId"
                    label="서브 카테고리"
                    value={
                        selectItemId === null ||
                        selectItemId === undefined ||
                        selectItemId === ''
                            ? ''
                            : selectItemId
                    }
                    onChange={onItemChangeHandler}
                >
                    <MenuItem value="">선택</MenuItem>
                    {items &&
                        items.map((item) => (
                            <MenuItem
                                key={`item-${item.itemId}`}
                                value={item.itemId}
                            >
                                {item.name}
                            </MenuItem>
                        ))}
                </Select>
            </FormControl>
        </div>
    );
};

export default PostCategorys;
