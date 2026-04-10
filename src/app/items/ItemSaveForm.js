import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import React, { useState, useCallback } from 'react';
import CustomTextField from '@/components/Ui/Inputs/CustomTextField';
import { useAppDispatch, useAppSelector } from '@/stores/hook';
import { findItems, saveItem } from '@/stores/slices/itemsSlice';

const ItemSaveForm = () => {
    const { selectCategoryId } = useAppSelector((state) => state.categorys);

    const dispatch = useAppDispatch();

    const [open, setOpen] = useState(false);

    const [name, setName] = useState(null);

    const onOpenHandler = () => {
        setOpen(true);
        onItemResetHandler();
    };

    const onCloseHandler = () => {
        setOpen(false);
        onItemResetHandler();
    };

    const onSubmitHandler = async () => {
        await dispatch(
            saveItem({
                categoryId: selectCategoryId,
                item: {
                    name: name,
                },
            })
        );

        await dispatch(
            findItems({
                categoryId: selectCategoryId,
            })
        );

        onCloseHandler();
    };

    const onChangeHandler = (e) => {
        const { value } = e.target;
        setName(value);
    };

    const onItemResetHandler = useCallback(() => {
        setName(null);
    }, []);

    return (
        <React.Fragment>
            <Button variant="contained" onClick={onOpenHandler} className="h-6">
                등록
            </Button>
            <Dialog open={open} onClose={onCloseHandler}>
                <DialogTitle>서브카테고리 등록</DialogTitle>
                <DialogContent>
                    <div className="pt-4">
                        <CustomTextField
                            label={'서브 카테고리 명'}
                            name={'name'}
                            value={
                                name === null || name === undefined ? '' : name
                            }
                            onChange={onChangeHandler}
                            required={true}
                        />
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onCloseHandler}>취소</Button>
                    <Button onClick={onSubmitHandler}>저장</Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
};

export default React.memo(ItemSaveForm);
