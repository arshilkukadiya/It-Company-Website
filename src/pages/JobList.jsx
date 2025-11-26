import axios from 'axios';
import './job.css'
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const JobList = () => {

    const [jobs, setjobs] = useState([]);
    const navigate = useNavigate();
    // const getStatus = (deadline) => {
    //     const today = new Date();
    //     const endDate = new Date(deadline);

    //     if (today > endDate) {
    //         return "closed"; // Deadline has passed
    //     } else {
    //         return "open"; // Today is between posted and deadline
    //     }
    // };
    const handleApply = async (job) => {
        navigate("/career/applicationform", {
            state: {
                // or "internship"
                jobId: job.id,
                type: job.job_type,
                title: job.title  // pass job ID
                // optionally pass title
            },
        });

    };
    const fetchJobs = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_BACKEND}/api/jobs`);
            const filteredData = res.data.filter((job) => job.status === 'open');
            setjobs(filteredData);
        } catch (err) {
            console.error('Failed to fetch blogs:', err.message);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    return (

        <div className="job-container">
            <div className="container pb-5 job-header">

                <h2 className="py-4">Current Openings</h2>
                {/* <h2 className='mb-4'>
                    {jobs.length} Results
                </h2> */}
                <div className="row">
                    {jobs.length === 0 ? (
                        <p>No open job positions available at the moment.</p>
                    ) : (
                        jobs.map((job, index) => (
                            // <Link key={index} to='/description' className='job-link' state={job}>
                            <div key={index} className="col-lg-4 b-4 pb-4">
                                <div className="card card-container">
                                    <div className="card-body">
                                        <h5 className="card-text fw-bold mb-2">
                                            {/* {index + 1}.  */}
                                            Title: {job.title}
                                        </h5>
                                        {/* <p className="text-muted mb-1">
                                    <strong>Description:</strong> {application.description || '-'}
                                </p> */}
                                        <h5 className="card-text mb-2">
                                            Location: {job.location}
                                        </h5>
                                        <h5 className="card-text mb-2">
                                            Location Type: {job.location_type}
                                        </h5>
                                        <h5 className="card-text mb-2">
                                            Job Type: {job.job_type}
                                        </h5>
                                        <h5 className="card-text mb-2">
                                            Experience: {job.experience_level}
                                        </h5>
                                        <h5 className="card-text mb-2">
                                            Deadline: {new Date(job.deadline).toLocaleDateString('en-US', {
                                                day: '2-digit',
                                                month: 'long',
                                                year: 'numeric',
                                            })}
                                        </h5>
                                        {/* <div className='mb-2 card-text'>
                                                <span className="pe-2 me-2 border-black border-end">
                                                    {/* <strong>Job Type:</strong>  */}

                                        {/* location: {job.location}
                                                </span>
                                                <span className="pe-2 me-2 border-black border-end">
                                                    {job.experience_level}
                                                </span>
                                                <span className="pe-2 me-2">
                                                    {job.location || '-'}
                                                </span>
                                            </div> */}
                                        {/* <p className="mb-1">
                                    <strong>Posted On:</strong>{' '}
                                    {new Date(application.created_at).toLocaleDateString('en-US', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric',
                                    })}
                                </p> */}
                                        {/* <p className="mb-1">
                                        <strong>Deadline:</strong>{' '}
                                        {new Date(application.deadline).toLocaleDateString('en-US', {
                                            day: '2-digit',
                                            month: 'long',
                                            year: 'numeric',
                                        })}
                                    </p> */}
                                        {/* <p className="mb-1">
                                        <strong>Status:</strong>{' '}
                                        <span className={` ${getStatus(application.deadline) === 'open' ? '' : ''}`}>
                                            {getStatus(application.deadline)}
                                        </span>
                                    </p> */}

                                        {/* <div className="d-flex gap-2">
                                        
                                    </div> */}

                                        <div className="d-flex gap-2 mt-3">
                                            <button className="responsive-button px-4" onClick={() => handleApply(job)}>Apply now</button>
                                            {/* <button className="btn btn-outline-danger" onClick={() => handleDelete(application.id)}>Remove</button> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            // </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobList;