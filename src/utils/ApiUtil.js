'use client';
import axios from 'axios';

import { getCookie, setCookie, deleteCookie } from './CookieUtil';
import { Notify } from './ToastUtil';

const BASE_URL = `${process.env.NEXT_PUBLIC_API_SERVER}/api/blog/admin`;
const LOGOUT_URL = `${process.env.NEXT_PUBLIC_PROJECTURL}${process.env.NEXT_PUBLIC_SIGN_OUT}`;

const Api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

Api.interceptors.request.use(function (config) {
    const accessToken = localStorage.getItem('accessToken');

    if (!accessToken) {
        config.headers = {
            ...config.headers,
        };

        return config;
    }
    config.headers = {
        ...config.headers,
        Authorization: `Bearer ${accessToken}`,
    };

    return config;
});

Api.interceptors.response.use(
    function (response) {
        return response;
    },

    async function (err) {
        const originalConfig = err.config;

        const { status, data } = err.response;
        const message = data.message || '';

        //console.log(err.response.status);
        if (status === 400) {
            Notify(2, data.message);
            //console.log(message);
        }

        //  권한 없음
        if (status === 401) {
            //todo
            //home으로 이동
            Notify(2, data.message);
            //window.location.replace(RE_URL);
        }

        if (status === 404) {
            Notify(2, data.message);
        }

        if (status === 405) {
            Notify(2, data.message);
        }

        //  토큰 재발급
        if (status === 444) {
            try {
                const refreshToken = getCookie('refreshToken');

                if (refreshToken) {
                    const accessToken = localStorage.getItem('accessToken');

                    const responseData = await axios.post(
                        `${BASE_URL}/auth/refresh`,
                        {
                            refreshToken: refreshToken,
                        },
                        {
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${accessToken}`,
                            },
                        }
                    );

                    if (responseData) {
                        deleteCookie('refreshToken');
                        localStorage.removeItem('accessToken');
                        localStorage.setItem(
                            'accessToken',
                            responseData.data.data.accessToken
                        );
                        setCookie(
                            'refreshToken',
                            responseData.data.data.refreshToken,
                            15
                        );

                        return await Api.request(originalConfig);
                    }
                } else {
                    console.log(refreshToken);
                    console.log('refreshtoken 없음');
                    //todo
                    window.location.replace(LOGOUT_URL);
                }
            } catch (err) {
                //445 외
                deleteCookie('refreshToken');
                localStorage.removeItem('accessToken');
                //todo
                window.location.replace(LOGOUT_URL);
            }
            return Promise.reject(err);
        }

        return Promise.reject(err);
    }
);

export default Api;
