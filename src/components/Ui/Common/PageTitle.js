import React from 'react';
import { Paper, Grid } from '@mui/material';

const PageTitle = ({ name, children }) => {
    return (
        <Grid item xs={12} md={12}>
            <Paper elevation={1} className="p-4">
                <div className={`flex flex-row justify-between`}>
                    <div>{name}</div>
                    {children && <div>{children}</div>}
                </div>
            </Paper>
        </Grid>
    );
};

export default PageTitle;
