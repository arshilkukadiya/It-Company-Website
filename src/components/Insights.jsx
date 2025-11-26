import React from 'react';
import LeftTextRightImg from './LeftTextRightImg';
import LeftImgRightText from './LeftImgRightText';
import CenterText from './CenterText';
import './Insights.css';
import image1 from '../assets/automotive/damil-gettyimages-913975548-670.jpg'

const Insights = ({blogs,Banner}) => {
    

    return (
        <>
            <div className='container-fluid bg-white'>
                <div className="container">
                <div className="insight-banner row p-3">
                    <div className="col-12">
                        <img src={Banner} className='img-fluid' alt="Banner" />
                    </div>
                </div>

                {blogs.map((blog, index) => (
                    <div className="insight-container my-4" key={index}>
                        {blog.Position === "left" && <LeftTextRightImg {...blog} />}
                        {blog.Position === "right" && <LeftImgRightText {...blog} />}
                        {blog.Position === "center" && <CenterText {...blog} />}
                    </div>
                ))}
                </div>
            </div>
        </>
    );
};

export default Insights;
