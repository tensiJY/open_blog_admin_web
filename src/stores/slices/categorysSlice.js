import Api from '@/utils/ApiUtil';
import { MSG, Notify } from '@/utils/ToastUtil';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    error: null,
    categorys: null,
    category: null,
    selectCategoryId: null,
};

const categorysSlice = createSlice({
    name: 'categorys',
    initialState: initialState,
    reducers: {
        resetCategorys: (state, action) => {
            return {
                ...initialState,
            };
        },
        setSelectCategoryId: (state, action) => {
            return {
                ...state,
                selectCategoryId: action.payload.selectCategoryId,
            };
        },
    },
    extraReducers: (builder) => {
        builder
            //  카테고리 전체 목록 조회
            .addCase(findCategorys.pending, (state) => {})
            .addCase(findCategorys.fulfilled, (state, action) => {
                const { categorys } = action.payload.data;
                state.categorys = categorys;
            })
            .addCase(findCategorys.rejected, (state) => {
                //state.isLogin = false;
            })

            //  카테고리 상세 조회
            .addCase(findCategory.pending, (state) => {})
            .addCase(findCategory.fulfilled, (state, action) => {
                const category = action.payload.data;

                state.category = category;
            })
            .addCase(findCategory.rejected, (state) => {})

            //  카테고리 수정
            .addCase(updateCategory.pending, (state) => {})
            .addCase(updateCategory.fulfilled, (state, action) => {
                const category = action.payload.data;

                state.category = category;

                Notify(1, MSG.UPDATE);
            })
            .addCase(updateCategory.rejected, (state) => {})
            //  카테고리 저장
            .addCase(saveCategory.pending, (state) => {})
            .addCase(saveCategory.fulfilled, (state, action) => {
                const category = action.payload.data;

                state.category = category;
                state.selectCategoryId = category.categoryId;
                Notify(1, MSG.SAVE);
            })
            .addCase(saveCategory.rejected, (state) => {});
    },
});

const { reducer, actions } = categorysSlice;

export const saveCategory = createAsyncThunk(
    'categorys/save',
    async (param) => {
        const { name, openYn } = param;
        const response = await Api.post(`/categorys`, {
            name,
            openYn,
        });
        return response.data;
    }
);

export const findCategorys = createAsyncThunk(
    'categorys/list',
    async (param) => {
        const response = await Api.get(`/categorys`);
        return response.data;
    }
);

export const findCategory = createAsyncThunk(
    'categorys/detail',
    async (param) => {
        const { categoryId } = param;
        const response = await Api.get(`/categorys/${categoryId}`);
        return response.data;
    }
);

export const updateCategory = createAsyncThunk(
    'categorys/update',
    async (param) => {
        const { categoryId, name, useYn, openYn } = param;

        const response = await Api.put(`/categorys/${categoryId}`, {
            name: name,
            useYn: useYn,
            openYn: openYn,
        });
        return response.data;
    }
);

export const { resetCategorys, setSelectCategoryId } = actions;

export default reducer;
