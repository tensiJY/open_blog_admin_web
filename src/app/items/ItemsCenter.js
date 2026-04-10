import ItemSaveForm from './ItemSaveForm';
import ItemsList from './ItemsList';

import React from 'react';

const ItemsCenter = () => {
    return (
        <div className={`w-full m-5`}>
            <div className="w-full flex flex-row">
                <div className="w-full flex justify-center items-center">
                    <span>서브 카테고리</span>

                    <div className="pl-10">
                        <ItemSaveForm />
                    </div>
                </div>
            </div>
            <ItemsList />
        </div>
    );
};

export default React.memo(ItemsCenter);
