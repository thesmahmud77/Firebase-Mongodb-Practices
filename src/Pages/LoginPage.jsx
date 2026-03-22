import React from "react";
import MyContainer from "../Container/MyContainer";
import { Link, NavLink } from "react-router";

const LoginPage = () => {
  return (
    <MyContainer>
      {/* ফর্মটিকে স্ক্রিনের মাঝখানে আনার জন্য flex এবং min-h ব্যবহার করা হয়েছে */}
      <div className="flex justify-center items-center min-h-[80vh]">
        {/* কার্ড কন্টেইনার: এখানে bg, shadow এবং border যুক্ত করা হয়েছে */}
        <div className="w-full max-w-[500px] mx-5 p-10 bg-base-100 border border-gray-200 shadow-2xl rounded-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-neutral text-white">
            Please Login Here
          </h2>

          <form>
            <fieldset className="fieldset space-y-4">
              <div>
                <label className="label font-semibold">Email</label>
                <input
                  type="email"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="label font-semibold">Password</label>
                <input
                  type="password"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Enter your password"
                />
              </div>

              <button className="btn btn-neutral w-full mt-6 shadow-md hover:shadow-lg transition-all">
                Login
              </button>
            </fieldset>
          </form>

          <p className="text-center mt-6 text-sm text-gray-500">
            If you have Account Already!!
            <span className="text-primary cursor-pointer hover:underline">
              <NavLink to={"/login"}>Please Login</NavLink>
            </span>
          </p>
        </div>
      </div>
    </MyContainer>
  );
};

export default LoginPage;
