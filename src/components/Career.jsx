import React, { useState } from "react";
import "./Career.css";
import axios from "axios";
import { useLocation } from "react-router-dom";

const CareerPage = () => {
  //   <select
  //     name="field"
  //     className="form-select mb-3"
  //     value={formData.field}
  // onChange={handleChange}
  //     required >
  //     <option value="">Select Field</option>
  //     <option value="Software Engineering">Software Engineering</option>
  //     <option value="Design">Design</option>
  //     <option value="Marketing">Marketing</option>
  //     <option value="Data Science">Data Science</option>
  //     <option value="Finance">Finance</option>
  //     <option value="HR">HR</option>
  //     <option value="Business">Business</option>
  //   </select>
  const location = useLocation();
  const [showFile, setShowFile] = useState(false);
  const { jobId, type, title } = location.state;
  // console.log(jobId,type,title);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    field: "",
    experience: "",
    resume: null,
    coverletter: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData((prev) => ({
        ...prev,
        resume: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Step 1: Upload resume file
      const formPayload = new FormData();
      formPayload.append("resume", formData.resume);
      formPayload.append("job_id", jobId);
      formPayload.append("applicant_name", formData.name);
      formPayload.append("email", formData.email);
      formPayload.append("phone", formData.phone);
      formPayload.append("cover_letter", formData.coverletter);
      type === "fulltime" && formPayload.append("field", formData.experience);

      const res = await axios.post(`${process.env.REACT_APP_BACKEND}/api/applications`, formPayload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 201) {
        alert("Application submitted successfully.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          field: "",
          experience: "",
          resume: null,
          coverletter: ""
        });
      } else {
        alert("Failed to submit application.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during submission.");
    }
  };

  const isSubmitDisabled = () => {
    return (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.resume ||
      !formData.coverletter ||
      (type === "fulltime" && !formData.experience)
    );
  };

  return (
    <div className="career-container">
      {/* <aside className="career-sidebar">
        <button
          onClick={() => settype("internship")}
          className={type === "internship" ? "active" : ""}
        >
          Internship
        </button>
        <button
          onClick={() => settype("job")}
          className={type === "job" ? "active" : ""}
        >
          Job
        </button>
      </aside> */}

      <main className="career-content ">

        <form onSubmit={handleSubmit}>
          <h2>
            Apply for {title}
          </h2>
          <div className="row">

            <div className="col-lg-6">
              <input
                name="name"
                placeholder="Full Name"
                className="form-control mb-3"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-6">
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="form-control mb-3"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-6">
              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                className="form-control mb-3"
                value={formData.phone}
                onChange={handleChange}
                required
              /></div>
            <div className="col-lg-6">
              {/* <label htmlFor="resume" className="form-label">Resume (PDF):</label> */}
              <input
                type={showFile ? "file" : "text"}
                name="resume"
                id="resume"
                onFocus={() => setShowFile(true)}
                placeholder="Upload Resume (pdf only)"
                className="form-control mb-3"
                accept=".pdf"
                onChange={handleChange}
                required
              /></div>
            {/* 
          {formData.resume && (
            <small className="text-muted mb-3">Selected: {formData.resume.name}</small>
          )} */}

            {type === "fulltime" && (
              <div className="col-lg-6">
                <input
                  name="experience"
                  placeholder="Years of Experience"
                  className="form-control mb-3"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                /></div>
            )}
            <div className="col-lg-6">
              <textarea
                name="coverletter"
                placeholder="Cover Letter"
                className="form-control mb-3"
                rows="5"
                value={formData.coverletter}
                onChange={handleChange}
                required
              ></textarea>
            </div>
          </div>
          <button
            className="responsive-button px-4"
            type="submit"
            disabled={isSubmitDisabled()}
          >
            Submit Application
          </button>
        </form>
      </main>
    </div>
  );
};

export default CareerPage;