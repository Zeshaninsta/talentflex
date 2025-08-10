"use client";
import React, { useState } from "react";
import { useAuth } from "../../../../../context/AuthContext";

const NewJob = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    type: ["FULL_TIME"],
    postedById: user?.id,
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitData = async () => {
    try {
      const response = await fetch("http://localhost:3001/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        console.log("something went wrong");
      }
      const result = await response.json();
      console.log(result.message || "Job Created sucessful!");
      setFormData({
        title: "",
        description: "",
        location: "",
        type: ["FULL_TIME"],
        postedById: "",
      });
    } catch (error) {
      console.log("something went wrong");
    }
  };

  //   enum JobType {
  //   FULL_TIME
  //   PART_TIME
  //   INTERNSHIP
  //   REMOTE
  // }
  return (
    <div className="w-full min-h-screen ">
      <div className="w-full max-w-4xl mx-auto flex flex-col justify-start items-start">
        <h1>Post New Job</h1>
        <div className="w-full p-6 mt-6 border border-border-100 flex flex-col justify-self-start items-start space-y-3 ">
          <div className="w-full flex flex-col justify-start items-start space-y-2">
            <label className="flex items-center">
              Job Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full p-3 border border-border-100 outline-none focus:border-border-900 text-text-dark-800"
            />
          </div>
          <div className="w-full flex flex-col justify-start items-start space-y-2">
            <label className="flex items-center">
              Job description <span className="text-red-500">*</span>
            </label>
            <input
              name="description"
              type="text"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full p-3 border border-border-100 outline-none focus:border-border-900 text-text-dark-800"
            />
          </div>
          <div className="w-full flex flex-col justify-start items-start space-y-2">
            <label className="flex items-center">
              Job location <span className="text-red-500">*</span>
            </label>
            <input
              name="location"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full p-3 border border-border-100 outline-none focus:border-border-900 text-text-dark-800"
            />
          </div>
          <div className="w-full flex flex-col justify-start items-start space-y-2">
            <label className="flex items-center">
              Job Type <span className="text-red-500">*</span>
            </label>
            <select
              name="type"
              onChange={handleInputChange}
              value={formData.type}
              className="w-full border border-border-100 p-4"
            >
              <option
                value="FULL_TIME"
                className="hover:bg-dark-800 hover:text-light-50 cursor-pointer"
              >
                FULL TIME
              </option>
              <option
                value="PART_TIME"
                className="hover:bg-dark-800 hover:text-light-50 cursor-pointer"
              >
                PART TIME
              </option>
              <option
                value="INTERNSHIP"
                className="hover:bg-dark-800 hover:text-light-50 cursor-pointer"
              >
                INTERNSHIP
              </option>
              <option
                value="REMOTE"
                className="hover:bg-dark-800 hover:text-light-50 cursor-pointer"
              >
                REMOTE
              </option>
            </select>
          </div>

          <button
            onClick={handleSubmitData}
            className="w-full p-4 bg-dark-800 hover:bg-dark-900 text-light-50 duration-500 cursor-pointer ease-in-out"
          >
            Add New Job
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewJob;
