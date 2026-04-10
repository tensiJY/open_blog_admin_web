'use client';
import { useAppSelector } from '@/stores/hook';

import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { getCookie } from '@/utils/CookieUtil';
import SideBar from '../Ui/Common/SideBar';
import { Box } from '@mui/material';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Header from '../Ui/Common/Header';

const PageLayout = ({ children }) => {
    const router = useRouter();
    const { isLogin } = useAppSelector((state) => state.auths);

    useEffect(() => {
        if (!isLogin) {
            router.push('/');
        }
    }, [router, isLogin]);

    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken');

        const refreshToken = getCookie('refreshToken');

        if (!accessToken) {
            router.push('/signout');
        }

        if (!refreshToken) {
            router.push('/signout');
        }
    }, [router]);

    return (
        <>
            {isLogin && (
                <Box sx={{ display: 'flex' }}>
                    <Header />
                    <SideBar />
                    <Box
                        component="main"
                        sx={{
                            backgroundColor: (theme) =>
                                theme.palette.mode === 'light'
                                    ? theme.palette.grey[100]
                                    : theme.palette.grey[900],
                            flexGrow: 1,
                            height: '100vh',
                            overflow: 'auto',
                        }}
                    >
                        <Toolbar />
                        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                            {children}
                        </Container>
                    </Box>
                </Box>
            )}
        </>
    );
};

export default PageLayout;
