'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';

import { useAppDispatch, useAppSelector } from '@/stores/hook';
import { findPost, updatePost, resetPosts } from '@/stores/slices/postsSlice';
import PostCreateInputs from '../create/PostCreateInputs';
import PostCreateEditor from '../create/PostCreateEditor';
import PostCreateButton from '../create/PostCreateButton';

import { useRouter } from 'next/navigation';
import { Notify } from '@/utils/ToastUtil';

const PostDetail = ({ id }) => {
    const router = useRouter();

    const [input, setInput] = useState({
        title: '',
        keywordText: '',
        description: '',
        useYn: '',
    });

    const dispatch = useAppDispatch();

    const editorRef = useRef();

    const { categorys, selectCategoryId, items, selectItemId, post, fileIds } =
        useAppSelector((state) => state.posts);

    useEffect(() => {
        const getPost = async () => {
            const result = await dispatch(
                findPost({
                    postId: id,
                })
            );

            const { post } = result.payload.data;
            //console.log(post);

            setInput((prev) => {
                return {
                    title: post.title,
                    keywordText: post.keywordText,
                    description: post.description,
                    useYn: post.useYn,
                };
            });
        };

        getPost();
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

    const onUpdateHandler = useCallback(async () => {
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

        try {
            const result = await dispatch(
                updatePost({
                    post: {
                        ...input,
                        content: content,
                        categoryId: selectCategoryId,
                        itemId: selectItemId,
                        fileIds: fileIds,
                    },
                    postId: id,
                })
            );

            await dispatch(resetPosts());
            window.location.reload();
            //const { postId } = result.payload.data;

            //router.push(`/posts/${postId}?re=${new Date().getTime()}`);
            //router.push('/posts');
        } catch (err) {
            //console.log(err);
        }
    }, [selectCategoryId, selectItemId, input, fileIds]);

    return (
        <>
            <PostCreateInputs input={input} onChange={onInputChangeHandler} />

            {post && (
                <PostCreateEditor
                    editorRef={editorRef}
                    initialValue={post?.content}
                />
            )}

            <PostCreateButton onList={onListHandler} onSave={onUpdateHandler} />
        </>
    );
};

export default PostDetail;
