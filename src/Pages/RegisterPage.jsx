import React, { useContext } from "react";
import MyContainer from "../Container/MyContainer";
import { NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const RegisterPage = () => {
  const { SignInWithGoogle, registerEmailPassword } = useContext(AuthContext);
  // console.log(SignInWithGoogle);

  // GoogleRegister
  const handleGoogleSignIn = () => {
    SignInWithGoogle()
      .then((result) => {
        // console.log(result.user);
      })
      .catch((error) => {
        // console.log(error);
      });
  };

  // Create User With Login Password
  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);
    registerEmailPassword(email, password)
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
            Please Register Here
          </h2>

          <form onSubmit={handleRegister}>
            <fieldset className="fieldset space-y-4">
              <div>
                <label className="label font-semibold">Name</label>
                <input
                  name="name"
                  type="name"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Enter your email"
                />
              </div>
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
          {/* <!-- Google --> */}
          <button
            onClick={handleGoogleSignIn}
            class="btn bg-white text-black border-[#e5e5e5] w-full mt-2"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>

          <p className="text-center mt-6 text-sm text-gray-500">
            Don't have an account?
            <span className="text-primary cursor-pointer hover:underline">
              <NavLink to={"/login"}>Please Login</NavLink>
            </span>
          </p>
        </div>
      </div>
    </MyContainer>
  );
};

export default RegisterPage;
