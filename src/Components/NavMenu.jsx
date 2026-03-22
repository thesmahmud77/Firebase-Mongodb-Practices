import React from "react";
import { NavLink } from "react-router";
import MyContainer from "../Container/MyContainer";

const NavMenu = () => {
  return (
    <MyContainer>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text Bold">Email</h1>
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
          <img src="" alt="" />
        </div>
      </div>
    </MyContainer>
  );
};

export default NavMenu;
