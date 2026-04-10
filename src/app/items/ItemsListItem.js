import { ListItemButton, ListItemText } from '@mui/material';
import React from 'react';

const ItemListItem = ({
    id,
    name,
    onClick,
    selectItemId,
    selectCategoryId,
}) => {
    return (
        <ListItemButton
            onClick={() => {
                onClick(selectCategoryId, id);
            }}
            selected={id === selectItemId}
        >
            <ListItemText primary={name} />
        </ListItemButton>
    );
};

export default React.memo(ItemListItem);
