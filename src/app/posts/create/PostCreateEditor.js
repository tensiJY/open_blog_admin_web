import React, { useCallback } from 'react';

import { Grid, Paper } from '@mui/material';

import '@toast-ui/editor/dist/toastui-editor.css';
import { Editor } from '@toast-ui/react-editor';

import './PostCreateEditor.css';

import axios from 'axios';

import { IMG_UPLOAD_URL, NEXT_PUBLIC_FILE_SERVER } from '@/utils/Constants';

import { setFileId } from '@/stores/slices/postsSlice';
import { useAppDispatch, useAppSelector } from '@/stores/hook';

const PostCreateEditor = ({ editorRef, initialValue }) => {
    const dispatch = useAppDispatch();

    const onUploadImage = useCallback(async (blob, callback) => {
        // blob은 base64 인코딩된 이미지 파일

        const formData = new FormData();
        formData.append('files', blob);

        try {
            const res = await axios.post(IMG_UPLOAD_URL, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            //console.log(res.data);

            const { files } = await res.data.data;

            const url = `${NEXT_PUBLIC_FILE_SERVER}${files[0].urlPath}`;

            await dispatch(
                setFileId({
                    fileId: files[0].id,
                })
            );

            callback(url);
        } catch (e) {
            console.error(e);
        }
    }, []);

    return (
        <Grid item xs={12} md={12}>
            <Paper elevation={2} className="p-4">
                <Editor
                    initialValue={initialValue}
                    previewStyle="vertical"
                    height="450px"
                    initialEditType="wysiwyg"
                    useCommandShortcut={true}
                    theme={'white'}
                    ref={editorRef}
                    //hideModeSwitch={false}
                    hooks={{ addImageBlobHook: onUploadImage }}
                />
            </Paper>
        </Grid>
    );
};

export default React.memo(PostCreateEditor);
