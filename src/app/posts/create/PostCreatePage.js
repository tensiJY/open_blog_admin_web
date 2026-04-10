'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

import { useRouter } from 'next/navigation';
import {
    savePost,
    findCategorys,
    resetPosts,
} from '@/stores/slices/postsSlice';

import { useAppDispatch, useAppSelector } from '@/stores/hook';
import PostCreateEditor from './PostCreateEditor';

import { Notify } from '@/utils/ToastUtil';
import PostCreateInputs from './PostCreateInputs';
import PostCreateButton from './PostCreateButton';

const PostCreatePage = () => {
    const router = useRouter();

    const [input, setInput] = useState({
        title: '',
        keywordText: '',
        description: '',
        useYn: 'Y',
    });

    const dispatch = useAppDispatch();

    const editorRef = useRef();

    const { categorys, selectCategoryId, items, selectItemId, fileIds } =
        useAppSelector((state) => state.posts);

    useEffect(() => {
        dispatch(findCategorys());
    }, [dispatch]);

    const onInputChangeHandler = useCallback(
        (e) => {
            const { name, value } = e.target;
            setInput({
                ...input,
                [name]: value,
            });
        },
        [input]
    );

    const onListHandler = useCallback(() => {
        router.push('/posts');
    }, []);

    const onSaveHandler = useCallback(async () => {
        const ins = editorRef.current.getInstance();
        //const content = ins.getHTML();
        const content = ins.getMarkdown();
        //console.log(content);

        if (!selectCategoryId) {
            Notify(2, '카테고리를 선택해주세요');
            return;
        }

        if (!selectItemId) {
            Notify(2, '서브 카테고리를 선택해주세요');
            return;
        }

        //console.log(result.payload.data.postId);
        try {
            const result = await dispatch(
                savePost({
                    post: {
                        ...input,
                        content: content,
                        categoryId: selectCategoryId,
                        itemId: selectItemId,
                        fileIds: fileIds,
                    },
                })
            );

            const { postId } = result.payload.data;

            await dispatch(resetPosts());
            router.push(`/posts/${postId}`);
        } catch (err) {
            //console.log(err);
        }
    }, [selectCategoryId, selectItemId, input, fileIds]);

    return (
        <>
            <PostCreateInputs input={input} onChange={onInputChangeHandler} />

            <PostCreateEditor editorRef={editorRef} />

            <PostCreateButton
                onList={onListHandler}
                onSave={onSaveHandler}
                type={'save'}
            />
        </>
    );
};

export default PostCreatePage;
