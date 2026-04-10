'use client';

import { persistor } from '@/stores';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function page() {
    const router = useRouter();

    useEffect(() => {
        persistor.purge();
        router.push('/');
    }, []);

    return <></>;
}
