import { useAppDispatch, useAppSelector } from '@/stores/hook';

import React, { useEffect, useCallback, useState } from 'react';
import CustomTextField from '@/components/Ui/Inputs/CustomTextField';
import { Button, InputLabel, Select, MenuItem } from '@mui/material';
import { findItems, updateItem } from '@/stores/slices/itemsSlice';

const ItemSelectedItem = React.memo(() => {
    const { item: itemData, selectItemId } = useAppSelector(
        (state) => state.items
    );
    const { selectCategoryId } = useAppSelector((state) => state.categorys);

    const dispatch = useAppDispatch();

    const [item, setItem] = useState({
        ...itemData,
    });

    useEffect(() => {
        setItem({
            ...itemData,
        });
    }, [itemData]);

    const onChangeHandler = useCallback(
        (e) => {
            const { name, value } = e.target;

            setItem({
                ...item,
                [name]: value,
            });
        },
        [item]
    );

    const onUpdate = async () => {
        await dispatch(
            updateItem({
                categoryId: selectCategoryId,
                itemId: selectItemId,
                item: {
                    name: item.name,
                    useYn: item.useYn,
                },
            })
        );

        await dispatch(
            findItems({
                categoryId: selectCategoryId,
            })
        );
    };

    return (
        <div className="flex flex-col">
            <div className="flex justify-end">
                <Button variant="outlined" onClick={onUpdate}>
                    수정
                </Button>
            </div>

            <div className="pt-4">
                <CustomTextField
                    name="seq"
                    label="서브 카테고리 순번"
                    value={item.seq}
                    disabled={true}
                />
            </div>

            <div className="pt-4">
                <CustomTextField
                    name="name"
                    label="서브 카테고리 명"
                    value={item.name}
                    required={true}
                    onChange={onChangeHandler}
                />
            </div>

            <div className="pt-4">
                <InputLabel id="useYn">사용 여부</InputLabel>
                <Select
                    id="useYn"
                    value={item.useYn}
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

const ItemsRight = () => {
    return (
        <div className="w-full m-5">
            <div className="w-full flex flex-row">
                <div className="w-full flex justify-center items-center">
                    서브 카테고리 내용
                </div>
            </div>
            <div className="pt-10">
                <ItemSelectedItem />
            </div>
        </div>
    );
};

export default React.memo(ItemsRight);
