import React from 'react';
import { InputLabel, MenuItem, Select } from '@mui/material';

const CategoryUseYn = () => {
    return (
        <>
            <InputLabel id="useYn">사용 여부</InputLabel>
            <Select
                id="useYn"
                value={category.useYn}
                label="사용 여부"
                name={'useYn'}
                onChange={onChangeHandler}
                required
            >
                <MenuItem value={'Y'}>사용</MenuItem>
                <MenuItem value={'N'}>미사용</MenuItem>
            </Select>
        </>
    );
};

export default CategoryUseYn;
