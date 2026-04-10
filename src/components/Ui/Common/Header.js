'use client';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/stores/hook';

import { styled } from '@mui/material/styles';

import MuiAppBar from '@mui/material/AppBar';

import MenuIcon from '@mui/icons-material/Menu';

import { Typography, Toolbar, IconButton } from '@mui/material';

import { toggleDrawer } from '@/stores/slices/authsSlice';
import { persistor } from '@/stores';
import { getCookie } from 'cookies-next';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Header = () => {
    const { open, signInfo, isLogin } = useAppSelector((state) => state.auths);

    const dispatch = useAppDispatch();

    const onClickHandler = () => {
        dispatch(toggleDrawer());
    };

    const onSignOutHandler = async (e) => {
        await persistor.purge();
    };

    return (
        <AppBar position="absolute" open={open}>
            <Toolbar
                sx={{
                    pr: '24px', // keep right padding when drawer closed
                }}
            >
                <IconButton
                    edge="start"
                    color="inherit"
                    aria-label="open drawer"
                    onClick={onClickHandler}
                    sx={{
                        marginRight: '36px',
                        ...(open && { display: 'none' }),
                    }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography
                    component="h1"
                    variant="h6"
                    color="inherit"
                    noWrap
                    sx={{ flexGrow: 1 }}
                >
                    안녕하세요~
                </Typography>

                <div className="m-4">
                    {signInfo.loginId}({signInfo.name})
                </div>
                <div className="m-4">
                    <div className="cursor-pointer" onClick={onSignOutHandler}>
                        sign out
                    </div>
                </div>

                {/* <IconButton color="inherit">
                        <Badge badgeContent={4} color="secondary">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton> */}
            </Toolbar>
        </AppBar>
    );
};

export default Header;
