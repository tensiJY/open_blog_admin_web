import { ListItemButton, ListItemText } from '@mui/material';
import React from 'react';

const CategorysListItem = ({ id, name, onClick, selectCategoryId }) => {
    return (
        <ListItemButton
            onClick={onClick.bind(this, id)}
            selected={id === selectCategoryId}
        >
            <ListItemText primary={name} />
        </ListItemButton>
    );
};

export default React.memo(CategorysListItem);
