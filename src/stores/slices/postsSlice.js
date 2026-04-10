import Api from '@/utils/ApiUtil';
import { MSG, Notify } from '@/utils/ToastUtil';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    error: null,
    posts: [],
    pageInfo: null,
    categorys: [],
    selectCategoryId: null,
    items: [],
    selectItemId: null,
    post: null,
    fileIds: [],
};

const postsSlice = createSlice({
    name: 'posts',
    initialState: initialState,
    reducers: {
        resetPosts: (state, action) => {
            return {
                ...initialState,
            };
        },
        setSelectCategoryId: (state, action) => {
            return {
                ...state,
                selectCategoryId: action.payload.selectCategoryId,
            };
        },
        setSelectItemId: (state, action) => {
            //console.log(action.payload.selectItemId);
            return {
                ...state,
                selectItemId: action.payload.selectItemId,
            };
        },
        setFileId: (state, action) => {
            const fileId = action.payload.fileId;

            return {
                ...state,
                fileIds: [...state.fileIds, fileId],
            };
        },
    },
    extraReducers: (builder) => {
        builder
            //  카테고리 전체 목록 조회
            .addCase(findCategorys.pending, (state) => {})
            .addCase(findCategorys.fulfilled, (state, action) => {
                const { categorys } = action.payload.data;
                state.categorys = categorys;
            })
            .addCase(findCategorys.rejected, (state) => {
                //state.isLogin = false;
            })
            //  서브 카테고리 전체 조회
            .addCase(findItems.pending, (state) => {})
            .addCase(findItems.fulfilled, (state, action) => {
                const { items } = action.payload.data;
                state.items = items;
            })
            .addCase(findItems.rejected, (state) => {
                //state.isLogin = false;
            })
            //  post 등록
            .addCase(savePost.pending, (state) => {})
            .addCase(savePost.fulfilled, (state, action) => {
                const post = action.payload.data;
                Notify(1, MSG.SAVE);
            })
            .addCase(savePost.rejected, (state) => {
                //state.isLogin = false;
            })

            //  posts 전체 조회
            .addCase(findPosts.pending, (state) => {})
            .addCase(findPosts.fulfilled, (state, action) => {
                //console.log(action);
                const { payload, meta } = action;
                const { pageInfo, posts } = payload.data;

                //const { pageNumber, searchText } = meta.arg;
                //state.pageNumber = pageNumber;
                //state.searchText = searchText;

                state.posts = posts;
                state.pageInfo = pageInfo;
            })
            .addCase(findPosts.rejected, (state) => {
                //state.isLogin = false;
            })

            //  post 상세 조회
            .addCase(findPost.pending, (state) => {})
            .addCase(findPost.fulfilled, (state, action) => {
                //console.log(action);
                const { categorys, items, post } = action.payload.data;
                state.categorys = categorys;
                state.items = items;
                state.selectCategoryId = post.categoryId;
                state.selectItemId = post.itemId;
                state.post = post;
            })
            .addCase(findPost.rejected, (state) => {
                //state.isLogin = false;
            })

            //  post 수정
            .addCase(updatePost.pending, (state) => {})
            .addCase(updatePost.fulfilled, (state, action) => {
                //console.log(action);
                //const { categorys, items, post } = action.payload.data;
                //state.categorys = categorys;
                //state.items = items;
                //state.selectCategoryId = post.categoryId;
                //state.selectItemId = post.itemId;
                //state.post = post;
                Notify(1, MSG.UPDATE);
            })
            .addCase(updatePost.rejected, (state) => {
                //state.isLogin = false;
            });
    },
});

const { reducer, actions } = postsSlice;

export const findItems = createAsyncThunk('posts/items/list', async (param) => {
    const { categoryId } = param;
    const response = await Api.get(`/categorys/${categoryId}/items`);
    return response.data;
});

export const findCategorys = createAsyncThunk(
    'posts/categorys/list',
    async (param) => {
        const response = await Api.get(`/categorys`);
        return response.data;
    }
);

export const savePost = createAsyncThunk('posts/save', async (param) => {
    //const { post, categoryId, itemId } = param;
    //console.log(param);
    const { post } = param;
    const response = await Api.post(`/posts`, {
        ...post,
    });
    return response.data;
});

export const findPosts = createAsyncThunk('posts/list', async (param) => {
    const { pageNumber, pageSize, searchText } = param;
    //console.log(param);

    let url = `/posts?pageNumber=${pageNumber}&pageSize=${pageSize}`;
    if (searchText != null || searchText != undefined || searchText != '') {
        url += `&searchText=${searchText}`;
    } else {
        url += `&searchText=''`;
    }

    const response = await Api.get(url);
    return response.data;
});

export const findPost = createAsyncThunk('posts/detail', async (param) => {
    const { postId } = param;
    const response = await Api.get(`/posts/${postId}`);
    return response.data;
});

export const updatePost = createAsyncThunk('posts/update', async (param) => {
    //const { post, categoryId, itemId } = param;
    //console.log(param);
    const { post, postId } = param;
    const response = await Api.put(`/posts/${postId}`, {
        ...post,
    });
    return response.data;
});

export const { resetPosts, setSelectCategoryId, setSelectItemId, setFileId } =
    actions;

export default reducer;
