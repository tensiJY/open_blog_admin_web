'use client'

import { Button } from '@mui/material';

import { useRouter } from 'next/navigation';

const PostPageButton = () => {
    const router = useRouter();

    return (
        <div>
           
            <Button
                onClick={() => {
                    router.push('/posts/create');
                }}
                variant="outlined"
                color="info"
                className="ml-4"
            >
                등록
            </Button>
        </div>
    );
};

export default PostPageButton;
