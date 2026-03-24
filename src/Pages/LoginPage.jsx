import React, { use } from "react";
import MyContainer from "../Container/MyContainer";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const LoginPage = () => {
  const { LoginEmailPassword } = use(AuthContext);

  const handleLoginUser = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);
    LoginEmailPassword(email, password)
      .then((result) => {
        console.log(result);
        Swal.fire({
          title: "You Have Login Succesfully",
          icon: "success",
          draggable: true,
        });
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: { error },
          text: "Something went wrong!",
          footer: '<a href="#">Why do I have this issue?</a>',
        });
      });
  };
  return (
    <MyContainer>
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="w-full max-w-[500px] mx-5 p-10 bg-base-100 border border-gray-200 shadow-2xl rounded-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-neutral text-white">
            Please Login Here
          </h2>

          <form onSubmit={handleLoginUser}>
            <fieldset className="fieldset space-y-4">
              <div>
                <label className="label font-semibold">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="label font-semibold">Password</label>
                <input
                  name="password"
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
              <NavLink to={"/register"}>Please Login</NavLink>
            </span>
          </p>
        </div>
      </div>
    </MyContainer>
  );
};

export default LoginPage;
