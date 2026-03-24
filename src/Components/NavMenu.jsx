import React, { use } from "react";
import { NavLink } from "react-router";
import MyContainer from "../Container/MyContainer";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const NavMenu = () => {
  const { user, SignOutGoogle } = use(AuthContext);
  console.log(user);

  const handleSignOut = () => {
    SignOutGoogle()
      .then(() => {
        // Sign-out successful.
        // alert("Sign-out successful");
        Swal.fire({
          title: "You have logout Successfully",
          icon: "success",
          draggable: true,
        });
      })
      .catch((error) => {
        // An error happened.
      });
  };
  return (
    <MyContainer>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text Bold">
            {user ? user.email : "No Email"}
          </h1>
        </div>
        <div>
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              isActive
                ? "underline bg-red-200 px-3 py-1 rounded text-black"
                : "px-3 py-1"
            }
          >
            Home
          </NavLink>
          <NavLink
            to={"/login"}
            className={({ isActive }) =>
              isActive
                ? "underline bg-red-200 px-3 py-1 rounded text-black"
                : "px-3 py-1"
            }
          >
            Login
          </NavLink>
          <NavLink
            to={"/register"}
            className={({ isActive }) =>
              isActive
                ? "underline bg-red-200 px-3 py-1 rounded text-black"
                : "px-3 py-1"
            }
          >
            Register
          </NavLink>
        </div>
        <div>
          {user ? (
            <button onClick={handleSignOut} className="btn btn-primary">
              SignOut
            </button>
          ) : (
            <NavLink className="btn btn-primary" to={"/login"}>
              Login
            </NavLink>
          )}
        </div>
      </div>
    </MyContainer>
  );
};

export default NavMenu;
