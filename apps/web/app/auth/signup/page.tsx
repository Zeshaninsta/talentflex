"use client";
import { useState } from "react";
import { useToast } from "../../../components/Toast";
import Link from "next/link";
import Image from "next/image";

const Signup = () => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const toast = useToast();

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok) {
        console.log("something went wrong");
        toast.error("something went wrong");
      }
      console.log("user registered successfully!", result);
      toast.success("user registered successfully!");
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "USER",
      });
    } catch (error) {
      console.log("something went wrong");
      toast.error("something went wrong");
    }
  };
  return (
    <div className="w-full flex justify-center items-center h-screen">
      <div className="w-full max-w-2xl mx-auto p-8 bg-bg-light-100 rounded-md shadow  border border-border-100 flex flex-col justify-center items-center">
        <h1 className="text-4xl text-center font-black text-text-dark-800">
          Signup
        </h1>
        <p className="text-sm text-text-dark-400 font-normal mt-4">
          Do you have account?{" "}
          <Link
            href="/auth/login"
            className="text-primary-400 hover:text-primary-600 cursor-pointer"
          >
            Login
          </Link>
        </p>
        <div className="w-full flex flex-col justify-start items-start  p-4 gap-3">
          <div className="w-full flex flex-col  justify-start items-start px-6 space-y-2">
            <label className="flex items-center space-x-3 text-sm">
              Full Name <span className="text-error-400">*</span>
            </label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-primary-100 focus:border-border-600 text-text-dark-900 rounded-sm"
            />
          </div>
          <div className="w-full flex flex-col  justify-start items-start  px-6 space-y-2">
            <label className="flex items-center space-x-3 text-sm">
              Email <span className="text-error-400">*</span>
            </label>
            <input
              name="email"
              type="text"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-primary-100 focus:border-border-600 text-text-dark-900 rounded-sm"
            />
          </div>
          <div className="w-full flex flex-col  justify-start items-start  px-6 space-y-2">
            <label className="flex items-center space-x-3 text-sm">
              Password <span className="text-error-400">*</span>
            </label>
            <div className="flex w-full justify-between items-center relative">
              <input
                name="password"
                type={show ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-primary-100 focus:border-border-600 text-text-dark-900 rounded-sm"
              />
              <span
                className="absolute right-3  cursor-pointer"
                onClick={() => setShow(!show)}
              >
                <span className={` px-3 py-1 rounded-sm cursor-pointer`}>
                  {show ? (
                    <Image
                      src="/eye.svg"
                      alt="eye"
                      width={10}
                      height={10}
                      className="w-5 h-5 object-cover object-center"
                    />
                  ) : (
                    <Image
                      src="/eye-closed.svg"
                      alt="eye-closed"
                      width={10}
                      height={10}
                      className="w-5 h-5 object-cover object-center"
                    />
                  )}
                </span>
              </span>
            </div>
          </div>
          <div className="w-full flex flex-col  justify-start items-start  px-6 space-y-2">
            <label className="flex items-center space-x-3 text-sm">
              Role <span className="text-error-400">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="w-full border border-border-100 cursor-pointer p-4 "
            >
              <option
                value="USER"
                className="w-full border-none cursor-pointer p-2"
              >
                User
              </option>
              <option
                value="ADMIN"
                className="w-full border-none cursor-pointer p-2"
              >
                admin
              </option>
              <option
                value="EMPLOYER"
                className="w-full border-none cursor-pointer p-2"
              >
                Employer
              </option>
            </select>
            <button
              className="w-full p-3 mt-2 bg-text-dark-800 hover:bg-text-dark-900 duration-500 ease-in-out text-bg-light-100 cursor-pointer"
              onClick={handleSubmit}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
