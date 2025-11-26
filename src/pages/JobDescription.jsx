import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const JobDescription = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const application = location.state;
    const handleApply = async (id) => {
        navigate("/career/applicationform", {
            state: {
                // or "internship"
                jobId: id,
                type: application.job_type,
                title: application.title  // pass job ID
                // optionally pass title
            },
        });

    };
    return (
        <div className='job-container'>
            <div className="container py-5">
                <h2 className="mb-3 job-header">{application.title}</h2>
                <div className="mb-4 d-flex flex-wrap gap-3 job-text">
                    <span className="border-black border-end pe-3"><strong>Job Type:</strong> {application.job_type}</span>
                    <span className="border-black border-end pe-3"><strong>Level:</strong> {application.Level}</span>
                    <span><strong>Location:</strong> {application.location || '-'}</span>
                </div>
                <div className="d-flex gap-2">
                    <button className="responsive-button px-4" onClick={() => handleApply(application.id)}>Apply for this job</button>
                    {/* <button className="btn btn-outline-danger" onClick={() => handleDelete(application.id)}>Remove</button> */}
                </div>
                <h4 className='job-header'>Description</h4>
                <p className='job-text'>{application.description}</p>
                {/* <h4 className='job-header'>Description</h4>
                <p className='job-text'>{application.description}</p> */}
            </div>
        </div>


    );
};

export default JobDescription;