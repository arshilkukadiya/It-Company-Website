import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Insights from './Insights';
import axios from 'axios';

const InsightsWrapper = () => {
    const location = useLocation();
    const [banner, setBanner] = useState([]);
    const [blogs, setBlogs] = useState(null);
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_BACKEND}/api/blogs`);
                const match = res.data.find(section => section.url === location.pathname);
                setBlogs(match ? match.blog : []);
                setBanner(match ? match.image_url : []);
                console.log(blogs);
            } catch (error) {
                console.error('Error fetching blog data:', error);
            }
        };

        fetchBlogs();
    }, [location.pathname]);

    //  useEffect(() => {
    //     fetch('/blogData.json')
    //         .then(response => response.json())
    //         .then(data => {
    //             const match = data.blogs.find(section => section.url === location.pathname);
    //             setBlogs(match ? match.Blog : []);
    //             setBanner(match ? match.Banner : []);
    //         })
    //         .catch(error => console.error('Error loading blog data:', error));
    // }, [location.pathname]);


    if (!blogs) return <p>Loading...</p>;

    return <Insights blogs={blogs} Banner={banner} />;
};

export default InsightsWrapper;
