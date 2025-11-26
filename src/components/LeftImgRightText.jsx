import React from 'react';

const LeftImgRightText = ({ img, title, description }) => {
    return (
        <div className="row ">
            <div className="col-lg-5 insight-pic">
                <img src={img} className='img-fluid' />
            </div>
            <div className="col-lg-7 fs-5 insight-content">
                <div className="fs-3 fs-lg-2 blogsection-title">{title}</div>
               <p>{description}</p> 
            </div>
        </div>
    );
};

export default LeftImgRightText;