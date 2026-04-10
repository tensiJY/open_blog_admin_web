import React from 'react';
import { Grid, Paper, Button } from '@mui/material';

/**
 *
 * @param {*} onList
 * @param {*} onSave
 * @param {*} type > save 저장, 수정
 * @returns
 */
const PostCreateButton = ({ onList, onSave, type }) => {
    return (
        <Grid item xs={12}>
            <Paper elevation={2} className="flex p-4 justify-end">
                <Button onClick={onList} variant="outlined" color="primary">
                    목록
                </Button>
                <Button
                    onClick={onSave}
                    variant="outlined"
                    color="info"
                    className="ml-4"
                >
                    {type === 'save' ? '저장' : '수정'}
                </Button>
            </Paper>
        </Grid>
    );
};

export default React.memo(PostCreateButton);
