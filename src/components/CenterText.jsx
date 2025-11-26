import React from 'react';

const CenterText = ({ title, description }) => {
    return (
        <div className="row">
            <div className="col-12 fs-5  insight-content">
                <div className="fs-3 fs-lg-2 blogsection-title text-center">{title}</div>
               <p> {description}</p>
            </div>
        </div>
    );
};

export default CenterText;