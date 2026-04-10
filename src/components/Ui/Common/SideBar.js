import { usePathname } from 'next/navigation';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/stores/hook';
import { useRouter } from 'next/navigation';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import MuiDrawer from '@mui/material/Drawer';
import { toggleDrawer } from '@/stores/slices/authsSlice';

import {
    List,
    ListItemText,
    ListItemButton,
    Typography,
    Divider,
    Toolbar,
    IconButton,
} from '@mui/material';

const drawerWidth = 240;

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    '& .MuiDrawer-paper': {
        position: 'relative',
        whiteSpace: 'nowrap',
        width: drawerWidth,
        transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
        boxSizing: 'border-box',
        ...(!open && {
            overflowX: 'hidden',
            transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
            }),
            width: theme.spacing(7),
            [theme.breakpoints.up('sm')]: {
                width: theme.spacing(9),
            },
        }),
    },
}));

const SideBar = () => {
    const { menus, open } = useAppSelector((state) => state.auths);
    const pathName = usePathname();
    const router = useRouter();
    const dispatch = useAppDispatch();

    const onClickHandler = () => {
        dispatch(toggleDrawer());
    };

    const onRouterClickHandler = (id, href) => {
        router.push(href);
    };

    return (
        <>
            <Drawer variant="permanent" open={open}>
                <Toolbar
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        px: [1],
                    }}
                >
                    <IconButton onClick={onClickHandler}>
                        <ChevronLeftIcon />
                    </IconButton>
                </Toolbar>
                <Divider />
                <List component="nav">
                    {menus.map((menu) => {
                        return (
                            <div className="" key={menu.id}>
                                <ListItemButton
                                    onClick={() => {
                                        onRouterClickHandler(
                                            menu.id,
                                            menu.href
                                        );
                                    }}
                                    selected={
                                        pathName.indexOf(menu.href) > -1
                                            ? true
                                            : false
                                    }
                                >
                                    <ListItemText>{menu.name}</ListItemText>
                                </ListItemButton>
                                <Divider sx={{ my: 1 }} />
                            </div>
                        );
                    })}

                </List>
            </Drawer>
        </>
    );
};

export default SideBar;
