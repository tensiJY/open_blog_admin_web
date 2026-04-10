'use client';
import { useAppSelector } from '@/stores/hook';

import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import SignInForm from './SignInForm';

const SignInPage = () => {
    const router = useRouter();
    const { isLogin } = useAppSelector((state) => state.auths);

    useEffect(() => {
        if (isLogin) {
            router.push('/dashboard');
        }
    }, [isLogin]);

    return <React.Fragment>{!isLogin && <SignInForm />}</React.Fragment>;
};

export default React.memo(SignInPage);
