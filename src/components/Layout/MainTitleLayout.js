import React from 'react';

const MainTitleLayout = ({ name }) => {
    return (
        <div className="m-4">
            <h1 className="text-3xl text-white">{name}</h1>
        </div>
    );
};

export default React.memo(MainTitleLayout);
