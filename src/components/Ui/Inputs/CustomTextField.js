import { TextField } from '@mui/material';
import React from 'react';

const CustomTextField = ({
    label,
    name,
    value,
    onChange,
    disabled = false,
    required = false,
    style,
    placeholder,
}) => {
    return (
        <TextField
            name={name}
            label={label}
            variant="outlined"
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            style={style}
            placeholder={placeholder}
        />
    );
};

export default React.memo(CustomTextField);
