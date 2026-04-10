'use client';
import { useAppDispatch, useAppSelector } from '@/stores/hook';
import { findPosts, resetPosts } from '@/stores/slices/postsSlice';
import {
    Grid,
    Pagination,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

import { useSearchParams } from 'next/navigation';

const Posts = React.memo(() => {
    const { posts } = useAppSelector((state) => state.posts);

    const router = useRouter();

    const onClickHandler = (postId) => {
        //console.log(postId);
        router.push(`/posts/${postId}`);
    };

    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>No.</TableCell>
                    <TableCell>카테고리 명</TableCell>
                    <TableCell>서브카테고리 명</TableCell>
                    <TableCell>제목</TableCell>
                    <TableCell>사용여부</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {posts.map((post) => {
                    return (
                        <TableRow
                            key={post.postId}
                            hover
                            onClick={onClickHandler.bind(this, post.postId)}
                        >
                            <TableCell>{post.postId}</TableCell>
                            <TableCell>{post.categoryName}</TableCell>
                            <TableCell>{post.itemName}</TableCell>
                            <TableCell>{post.title}</TableCell>
                            <TableCell>{post.useYn}</TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
});

const PostPages = () => {
    const params = useSearchParams();
    const pageNumber = params.get('pageNumber');
    const pageSize = params.get('pageSize');
    const searchText = params.get('searchText');

    const { posts, pageInfo } = useAppSelector((state) => state.posts);

    const router = useRouter();

    const dispatch = useAppDispatch();

    const [page, setPage] = useState({
        pageNumber: Number(pageNumber) || 1,
        pageSize: Number(pageSize) || 10,
        searchText: searchText || '',
    });

    useEffect(() => {
        dispatch(
            findPosts({
                pageNumber: page.pageNumber,
                pageSize: page.pageSize,
                searchText: page.searchText,
            })
        );
    }, [dispatch]);

    useEffect(() => {
        return () => {
            dispatch(resetPosts());
        };
    }, []);

    const onChange = (event, value) => {
        //console.log(event);
        //console.log(value);

        router.push(
            `/posts?pageNumber=${value}&pageSize=${page.pageSize}&searchText=${page.searchText}`
        );

        setPage((prev) => {
            return {
                ...prev,
                pageNumber: value,
            };
        });
        dispatch(
            findPosts({
                pageNumber: value,
                pageSize: page.pageSize,
                searchText: page.searchText,
            })
        );
    };

    return (
        <Grid item xs={12} md={12}>
            <Paper elevation={2} className="p-4">
                <Posts />

                {pageInfo != null && (
                    <div className="pt-8 flex justify-center">
                        <Stack spacing={2}>
                            <Pagination
                                onChange={onChange}
                                count={
                                    pageInfo.totalPages === 0
                                        ? 1
                                        : pageInfo.totalPages
                                }
                                page={pageInfo.pageNumber}
                            ></Pagination>
                        </Stack>
                    </div>
                )}
            </Paper>
        </Grid>
    );
};

export default PostPages;
