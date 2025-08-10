"use client";
import React, { useEffect, useState } from "react";

interface JobsType {
  id: string;
  title: string;
  description: string;
  type: string[];
  location: string;
  createdAt: string;
}
const Job = () => {
  const [jobs, setJobs] = useState<JobsType[]>([]);
  const [filterJob, setFilterJob] = useState("");
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:3001/jobs");
        const result = await response.json();
        if (!response.ok) {
          console.log(result.message || "something went wrong");
        }
        setJobs(result);
      } catch (error) {
        console.log("something went wrong");
      }
    };
    fetchJobs();
  }, []);

  const jobSearch = jobs.filter(
    (job) =>
      job.title.includes(filterJob) || job.description.includes(filterJob)
  );
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="w-full min-h-screen overflow-hidden">
      <div className="w-full min-w-5xl mx-auto flex flex-col justify-center items-center">
        <h1 className="text-3xl text-dark-800 text-center">List of Jobs</h1>
        <div className="my-4 w-full">
          <input
            type="text"
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            className="w-full outline-none border border-border-100 p-3 text-dark-900 focus:border-border-900"
          />
        </div>
        <div className="w-full grid grid-cols-2 gap-4 mt-10">
          {jobSearch.map((job) => (
            <div
              key={job.id}
              className="w-full p-6 space-y-2 border border-border-100"
            >
              <div className="flex justify-between items-center">
                <h1 className="text-2xl text-dark-900">{job.title}</h1>
                <span>{formatDate(job.createdAt)}</span>
              </div>
              <div className="w-full flex items-center justify-between">
                <span className="text-xs text-brand-500 lowercase border border-brand-600 bg-brand-100 px-2 py-1">
                  {job.type}
                </span>
                <span className="text-xs text-accent-700 border border-accent-600 bg-accent-100 px-2 py-1">
                  {job.location}
                </span>
              </div>
              <p className="text-md text-dark-900">{job.description}</p>
              <button className="w-full p-2 text-light-100 bg-dark-800 hover:bg-dark-900 duration-500 cursor-pointer ease-in-out">
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Job;
