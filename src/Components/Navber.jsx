import React from "react";
import { NavLink } from "react-router";

const Navber = () => {
  return (
    <div>
      <div>
        <h1 className="text-2xl text Bold">Email</h1>
      </div>
      <div>
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            isActive ? "underline bg-blue-200 px-3 py-1 rounded" : "px-3 py-1"
          }
        >
          Home
        </NavLink>
        <NavLink
          to={"/login"}
          className={({ isActive }) =>
            isActive ? "underline bg-blue-200 px-3 py-1 rounded" : "px-3 py-1"
          }
        >
          Login
        </NavLink>
        <NavLink
          to={"/register"}
          className={({ isActive }) =>
            isActive ? "underline bg-blue-200 px-3 py-1 rounded" : "px-3 py-1"
          }
        >
          SignUp
        </NavLink>
      </div>
      <div>
        <img src="" alt="" />
      </div>
    </div>
  );
};

export default Navber;
