import { TextField } from '@mui/material';
import React from 'react';

const CategoryName = ({ label, value, onChange }) => {
    
    return (
        <TextField
            name="name"
            label={label}
            variant="outlined"
            value={value}
            onChange={onChange}
            required
        />
    );
};

export default React.memo(CategoryName);
