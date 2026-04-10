import React, { useState, useCallback, useEffect } from 'react';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import CategoryName from './CategoryName';
import CategoryOpenYn from './CategoryOpenYn';
import { useAppDispatch } from '@/stores/hook';
import { findCategorys, saveCategory } from '@/stores/slices/categorysSlice';

const CategorySaveForm = () => {
    const [open, setOpen] = useState(false);

    const [category, setCategory] = useState({
        name: null,
        openYn: 'N',
    });

    const dispatch = useAppDispatch();

    const onChangeHandler = useCallback(
        (e) => {
            const { name, value } = e.target;
            setCategory({
                ...category,
                [name]: value,
            });
        },
        [category]
    );

    const onOpenHandler = () => {
        setOpen(true);
        onCategoryResetHandler();
    };

    const onCloseHandler = () => {
        setOpen(false);
    };

    const onCategoryResetHandler = useCallback(() => {
        setCategory({
            name: null,
            openYn: 'N',
            //useYn: 'Y',
        });
    }, []);

    const onSubmitHandler = async () => {
        await dispatch(
            saveCategory({
                ...category,
            })
        );

        await dispatch(findCategorys());

        onCloseHandler();
    };

    return (
        <React.Fragment>
            <Button variant="contained" onClick={onOpenHandler}>
                등록
            </Button>
            <Dialog open={open} onClose={onCloseHandler}>
                <DialogTitle>카테고리 등록</DialogTitle>
                <DialogContent>
                    <div className="pt-4">
                        <CategoryName
                            value={
                                category.name === undefined ||
                                category.name === null
                                    ? ''
                                    : category.name
                            }
                            onChange={onChangeHandler}
                            label={'카테고리명'}
                        />
                    </div>

                    <div className="pt-4">
                        <CategoryOpenYn
                            value={category.openYn}
                            onChange={onChangeHandler}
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

export default React.memo(CategorySaveForm);
