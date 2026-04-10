import React from 'react';

import { Grid, Paper } from '@mui/material';
import PostTextFields from './PostTextFields';
import PostCategorys from './PostCategorys';

const PostCreateInputs = ({ input, onChange }) => {
    return (
        <Grid item xs={12} md={12}>
            <Paper elevation={2} className="p-4">
                <PostCategorys />
                <PostTextFields input={input} onChange={onChange} />
            </Paper>
        </Grid>
    );
};

export default React.memo(PostCreateInputs);
