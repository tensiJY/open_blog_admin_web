import React from 'react';

import CustomTextField from '@/components/Ui/Inputs/CustomTextField';

import { InputLabel, MenuItem, Select, FormControl } from '@mui/material';

const PostTextFields = ({ input, onChange }) => {
    return (
        <>
            <div className="pt-4">
                <CustomTextField
                    label={'제목'}
                    name={'title'}
                    required={true}
                    style={{ width: '100%' }}
                    placeholder={'제목은 80글자 내외로 작성'}
                    value={input.title}
                    onChange={onChange}
                />
            </div>

            <div className="pt-4">
                <CustomTextField
                    label={'키워드'}
                    name={'keywordText'}
                    style={{ width: '100%' }}
                    required={true}
                    placeholder={
                        '검색 키워드는 단어와 단어 사이에 컴마(,)로 구분 80자 내외 ex) 맛집, 부천 맛집 '
                    }
                    value={input.keywordText}
                    onChange={onChange}
                />
            </div>

            <div className="pt-4">
                <CustomTextField
                    label={'메타 설명'}
                    name={'description'}
                    style={{ width: '100%' }}
                    required={true}
                    placeholder={'메타 설명은 80자 내외로 작성'}
                    value={input.description}
                    onChange={onChange}
                />
            </div>

            <div className="pt-4">
                <FormControl sx={{ minWidth: 240 }} className="">
                    <InputLabel id="useYn">사용 여부</InputLabel>
                    <Select
                        id="useYn"
                        value={input.useYn}
                        label="사용 여부"
                        name={'useYn'}
                        onChange={onChange}
                        required
                    >
                        <MenuItem value={'Y'}>사용</MenuItem>
                        <MenuItem value={'N'}>미사용</MenuItem>
                    </Select>
                </FormControl>
            </div>
        </>
    );
};

export default React.memo(PostTextFields);
