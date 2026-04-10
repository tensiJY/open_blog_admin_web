'use client';
import React, { useEffect } from 'react';

import CategorySaveForm from './CateogrySaveForm';
import CategorysList from './CategorysList';

const CategorysLeft = ({
    categorys,
    onClick,
    selectCategoryId,
    isSaveForm,
    title,
}) => {
    return (
        <div className={`w-full  m-5`}>
            <div className="w-full flex flex-row">
                <div className="w-full flex justify-center items-center">
                    <span>{title}</span>
                    {isSaveForm && (
                        <div className="pl-10">
                            <CategorySaveForm />
                        </div>
                    )}
                </div>
            </div>
            <CategorysList
                categorys={categorys}
                onClick={onClick}
                selectCategoryId={selectCategoryId}
            />
        </div>
    );
};

export default React.memo(CategorysLeft);
