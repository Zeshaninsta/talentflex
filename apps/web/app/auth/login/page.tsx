"use client";
import React, { useState } from "react";
import Cookies from "js-cookie";
import { useToast } from "../../../components/Toast";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../../../context/AuthContext"; // import your auth hook
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const toast = useToast();
  const { login } = useAuth(); // get login function from context
  const router = useRouter();

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:3001/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Something went wrong");
        return;
      }

      toast.success("User logged in successfully!");

      // Instead of passing accessToken, read userInfo cookie which has user data for frontend
      const userInfoToken = Cookies.get("userInfo");
      if (userInfoToken) {
        login(userInfoToken); // update context immediately with correct token
      } else {
        toast.error("No token received from server");
      }

      setFormData({ email: "", password: "" });
    } catch (error) {
      toast.error("Unable to connect to the server");
    }
  };

  return (
    <div className="w-full flex justify-center items-center h-screen">
      <div className="w-full max-w-2xl mx-auto p-8 bg-bg-light-100 rounded-md shadow  border border-border-100 flex flex-col justify-center items-center">
        <h1 className="text-4xl text-center font-black text-text-dark-800">
          Login
        </h1>
        <p className="text-sm text-text-dark-400 font-normal mt-4">
          Don't have account?{" "}
          <Link
            href="/auth/signup"
            className="text-primary-400 hover:text-primary-600 cursor-pointer"
          >
            Signup
          </Link>
        </p>
        <div className="w-full flex flex-col justify-start items-start  p-4 gap-3">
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
            <button
              className="w-full p-3 mt-2 bg-text-dark-800 hover:bg-text-dark-900 duration-500 ease-in-out text-bg-light-100 cursor-pointer"
              onClick={handleSubmit}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
