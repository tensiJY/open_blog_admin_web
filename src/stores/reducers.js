import { combineReducers } from '@reduxjs/toolkit';

import authsSlice from './slices/authsSlice';
import categorysSlice from './slices/categorysSlice';
import itemsSlice from './slices/itemsSlice';
import postsSlice from './slices/postsSlice';

/**
 * 애플리케이션에서 목적에 따라 리듀서를 분리하여 관리 합니다.
 */
const rootReducer = combineReducers({
    auths: authsSlice,
    categorys: categorysSlice,
    items: itemsSlice,
    posts: postsSlice,
});

export default rootReducer;
