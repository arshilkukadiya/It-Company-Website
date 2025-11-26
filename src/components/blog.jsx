import React, { useEffect, useState } from 'react';
import './Blog.css'
import Marquee from 'react-fast-marquee';
import axios from 'axios';

const Blog = ({ blogRef }) => {
    const [News, setNews] = useState([]);
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_BACKEND}/api/blogs`);
                // const match = res.data.find(section => section.url === location.pathname);
                setNews(res.data);
                // setBanner(match ? match.Banner : []);
            } catch (error) {
                console.error('Error fetching blog data:', error);
            }
        };

        fetchBlogs();
    });

    //     useEffect(() => {
    //         fetch('/blogData.json')
    //             .then(response => response.json())
    //             .then(data => {
    //                 setNews(data.blogs);
    //             })
    //             .catch(error => console.error('Error loading blog data:', error));
    //     });

    return (
        <section ref={blogRef} id="blog-section" className="container-fluid text-white ">

            <div className='title_Blog' >
                <h3>Our latest insights</h3>
                <p>Insights that matter. Strategies that deliver. Explore what’s next with Techicom.</p>

            </div>

            {/* <marquee width="100%" direction="left" height="100%" scrollamount="5" >
                <div className='d-flex flex-row flex-nowrap'>
                    {[...news, ...news].map((item, index) => (
                        <div id='newscontainer' key={index} className='text-wrap m-3'>
                            <div>
                                {item.date}
                            </div>
                            <div>
                                {item.Headline}
                            </div>
                        </div>
                    ))}

                </div>
            </marquee> */}

            <Marquee gradient={false} speed={60} pauseOnHover={true} >
                {News.map((item, index) => (
                    <a href={item.url} id='news'>
                        <div
                            key={index}
                            className="mx-4 px-3 py-2  newscontainer"

                        >
                            <div className=" mb-2"> {new Date(item.created_at).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'long',
                                year: 'numeric'
                            })}</div>
                            <div>{item.title}</div>

                        </div>

                    </a>
                ))}

            </Marquee>

        </section>

    );
};

export default Blog;
