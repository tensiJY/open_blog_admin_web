import Api from '@/utils/ApiUtil';
import { setCookie, deleteCookie } from '@/utils/CookieUtil';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { PURGE } from 'redux-persist';

const BASE_URL = process.env.NEXT_PUBLIC_PROJECTURL;

const initialState = {
    loading: false,
    error: null,
    isLogin: false,
    signInfo: {
        loginId: '',
        name: '',
    },
    menus: [
        { id: 'a', href: `/dashboard`, name: 'dashboard' },
        { id: 'b', href: `/categorys`, name: '카테고리' },
        { id: 'c', href: `/items`, name: '서브카테고리' },
        { id: 'd', href: `/posts`, name: 'Post' },
    ],
    open: true,
};

const authsSlice = createSlice({
    name: 'auths',
    initialState: initialState,
    reducers: {
        toggleDrawer : (state, action) => {
            return(
                {
                    ...state,
                    open : !state.open
                }
            )
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signIn.pending, (state) => {})
            .addCase(signIn.fulfilled, (state, action) => {
                const { token, member } = action.payload.data;
                const { accessToken, refreshToken } = token;

                localStorage.setItem('accessToken', accessToken);
                setCookie('refreshToken', refreshToken, 15);

                state.isLogin =
                    accessToken !== '' && refreshToken !== '' ? true : false;

                state.signInfo = member;
            })
            .addCase(signIn.rejected, (state) => {
                //state.isLogin = false;
            })
            // .addCase(signOut.pending, (state) => { })
            // .addCase(signOut.fulfilled, (state, action) => {
            //     console.log("logout")
            // })
            // .addCase(signOut.rejected, (state) => { })
            .addCase(PURGE, (state) => {
                console.log('purge 111');
                localStorage.removeItem('accessToken');
                deleteCookie('refreshToken');
                console.log(state);
                return initialState;
            });
    },
});

const { reducer, actions } = authsSlice;

// export const signOut = createAsyncThunk('auths/signOut', async () => {
//     console.log(1111)
// });

export const signIn = createAsyncThunk('auths/signIn', async (param) => {
    const { id, password } = param;

    const response = await Api.post(`/auth/sign-in`, {
        id: id,
        password: password,
    });

    return response.data;
});

export const { toggleDrawer } = actions;

export default reducer;
