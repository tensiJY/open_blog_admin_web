//store
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';
import logger from 'redux-logger';

import storage from 'redux-persist/lib/storage';

import {
    persistReducer,
    persistStore,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';

const middleware = (getDefaultMiddleware) => {
    const middlewareArr = [];

    // 개발 환경에서만 logger 미들웨어 추가
    if (process.env.NODE_ENV === 'development') {
        middlewareArr.push(logger);
    }

    return getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    }).concat(middlewareArr);
};

const persistConfig = {
    key: 'persist:blogAdmin',
    storage,
    whitelist: ['auths'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    // combined된 여러개의 리듀서를 store에 저장합니다.
    reducer: persistedReducer,

    // 미들 웨어로 logger를 사용합니다.
    middleware: (getDefaultMiddleware) => middleware(getDefaultMiddleware),
});

export const persistor = persistStore(store); // persistor 완성
