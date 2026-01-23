"use client";

import React, { useState } from "react";

const page = () => {
  const [formData, setFormData] = useState({
    FullName: "",
    email: "",
    password: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  return (
    <div className="h-screen w-full  flex justify-center items-center flex-col ">
      <div className="bg-gray-200 px-5 py-10">
      <div className="mb-5">
        <h1 className="text-red-700 text-2xl">Form field</h1>
      </div>

      <div>
        <form onSubmit={handleSubmit}>

          <div className="px-2 py-4 flex gap-4 items-center justify-center">
            <label className="text-black font-bold">Full Name</label>
            <input
              type="text"
              name="FullName"
              value={formData.FullName}
              onChange={handleChange}
              placeholder="ENTER YOUR FULL NAME"
              className="text-black px-2 py-2 border border-black rounded-xl "
            />
          </div>

          <div className="px-2 py-4 flex gap-4 items-center justify-center">
            <label className="text-black font-bold">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ENTER YOUR EMAIL"
               className="text-black px-2 py-2 border border-black rounded-xl "
            
            />
          </div>

          <div className="px-2 py-4 flex gap-4 items-center justify-center">
            <label className="text-black font-bold">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="ENTER YOUR PASSWORD"
               className="text-black px-2 py-2 border border-black rounded-xl "
            
            />
          </div>

          <div className="px-2 py-4 flex gap-4 items-center justify-center">
            <label className="text-black font-bold">Message</label>
            <textarea
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="WRITE YOUR MESSAGE HERE"
               className="text-black px-2 py-2 border border-black rounded-xl "
            
            />
          </div>


            <div className="flex justify-center items-center rounded">
          <button className="text-black rounded bg-red-200 hover:bg-red-400 transition-colors px-2 py-3 cursor-pointer" type="submit">SUBMIT</button>
          </div>
        </form>



      </div>
      </div>
    </div>
  );
};

export default page;
