import Api from '@/utils/ApiUtil';
import { MSG, Notify } from '@/utils/ToastUtil';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    error: null,
    items: null,
    item: null,
    selectItemId: null,
};

const itemsSlice = createSlice({
    name: 'items',
    initialState: initialState,
    reducers: {
        resetItems: (state, action) => {
            return {
                ...initialState,
            };
        },
        setSelectItemId: (state, action) => {
            //console.log(action.payload.selectItemId);
            return {
                ...state,
                selectItemId: action.payload.selectItemId,
            };
        },
        removeItem: (state, action) => {
            return {
                ...state,
                item: null,
            };
        },
    },
    extraReducers: (builder) => {
        builder
            //  서브 카테고리 전체 조회
            .addCase(findItems.pending, (state) => {})
            .addCase(findItems.fulfilled, (state, action) => {
                const { items } = action.payload.data;
                state.items = items;
            })
            .addCase(findItems.rejected, (state) => {
                //state.isLogin = false;
            })
            //  서브 카테고리 저장
            .addCase(saveItem.pending, (state) => {})
            .addCase(saveItem.fulfilled, (state, action) => {
                const item = action.payload.data;
                state.item = item;
                state.selectItemId = item.itemId;
                Notify(1, MSG.SAVE);
            })
            .addCase(saveItem.rejected, (state) => {})
            //  서브 카테고리 상세 조회
            .addCase(findItem.pending, (state) => {})
            .addCase(findItem.fulfilled, (state, action) => {
                const item = action.payload.data;
                state.item = item;
            })
            .addCase(findItem.rejected, (state) => {})
            //  서브 카테고리 업데이트
            .addCase(updateItem.pending, (state) => {})
            .addCase(updateItem.fulfilled, (state, action) => {
                const item = action.payload.data;
                state.item = item;
                Notify(1, MSG.UPDATE);
            })
            .addCase(updateItem.rejected, (state) => {});
    },
});

const { reducer, actions } = itemsSlice;

export const updateItem = createAsyncThunk('items/update', async (param) => {
    const { categoryId, item, itemId } = param;
    const response = await Api.put(`/categorys/${categoryId}/items/${itemId}`, {
        name: item.name,
        useYn: item.useYn,
    });
    return response.data;
});

export const findItem = createAsyncThunk('items/detail', async (param) => {
    const { categoryId, itemId } = param;
    const response = await Api.get(`/categorys/${categoryId}/items/${itemId}`);
    return response.data;
});

export const findItems = createAsyncThunk('items/list', async (param) => {
    const { categoryId } = param;
    const response = await Api.get(`/categorys/${categoryId}/items`);
    return response.data;
});

export const saveItem = createAsyncThunk('items/save', async (param) => {
    const { categoryId, item } = param;
    const response = await Api.post(`/categorys/${categoryId}/items`, {
        name: item.name,
    });
    return response.data;
});

export const { resetItems, setSelectItemId, removeItem } = actions;

export default reducer;
