import React from 'react';

const PageHeader = ({Title}) => {
    return (
        <section
            className="breadcrumb__area breadcrumb__bg"
            data-background="assets/breadcrumb_bg.jpg"
            style={{ backgroundImage: 'url("assets/breadcrumb_bg.jpg")' }}
        >

            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="breadcrumb__content">
                            <h2 className="title">{Title}</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="breadcrumb__shape">
                <img src="assets/breadcrumb_shape01.png" alt="" />
                <img src="assets/breadcrumb_shape02.png" alt="" className="rightToLeft" />
                <img src="assets/breadcrumb_shape03.png" alt="" />
                <img src="assets/breadcrumb_shape04.png" alt="" />
                <img src="assets/breadcrumb_shape05.png" alt="" className="alltuchtopdown" />
            </div>
        </section>
    );
};

export default PageHeader;