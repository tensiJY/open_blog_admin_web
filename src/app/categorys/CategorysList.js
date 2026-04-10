import { List } from '@mui/material';
import React from 'react';
import CategorysListItem from './CategorysListItem';

const CategorysList = ({ categorys, onClick, selectCategoryId }) => {
    return (
        <div className="pt-10">
            <div className="h-96 overflow-y-scroll">
                <List
                    sx={{
                        width: '100%',
                        maxWidth: 360,
                        bgcolor: 'background.paper',
                    }}
                >
                    {categorys &&
                        categorys.map((category) => (
                            <CategorysListItem
                                key={category.categoryId}
                                name={category.name}
                                id={category.categoryId}
                                onClick={onClick}
                                selectCategoryId={selectCategoryId}
                            />
                        ))}
                </List>
            </div>
        </div>
    );
};

export default React.memo(CategorysList);
