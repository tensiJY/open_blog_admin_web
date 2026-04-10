import React from 'react';
import { InputLabel, MenuItem, Select } from '@mui/material';

const CategoryOpenYn = ({ value, onChange }) => {
    return (
        <>
            <InputLabel id="openYn">오픈 여부</InputLabel>
            <Select
                id="openYn"
                value={value}
                label="오픈 여부"
                name={'openYn'}
                onChange={onChange}
                required
            >
                <MenuItem value={'Y'}>열기</MenuItem>
                <MenuItem value={'N'}>닫기</MenuItem>
            </Select>
        </>
    );
};

export default React.memo(CategoryOpenYn);
