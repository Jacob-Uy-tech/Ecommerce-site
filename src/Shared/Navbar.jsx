import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

function Navbar() {
  const navLinkss = [
    { to: "/newarrivals", label: "New Arrivals" },
    { to: "/sales", label: "Sales" },
    { to: "/men", label: "Men" },
    { to: "/women", label: "Women" },
    { to: "/children", label: "Children" },
    { to: "/brand", label: "Brand" },
  ];
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className=" relative flex justify-between items-center p-4  bg-black text-white">
      <div className="text-4xl font-extrabold italic">
        <NavLink to="/">JACOB</NavLink>
      </div>

      <div className="hidden lg:block">
        <div className="flex gap-4 justify-center items-center text-sm font-semibold">
          {navLinkss.map((item, i) => (
            <NavLink
              key={i}
              className={({ isActive }) =>
                `  ${
                  isActive ? "rounded-full border-[1px] border-white p-2" : ""
                } `
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
      <div className="hidden md:block">
        <div className="flex gap-4">
          <NavLink
            className={`rounded-full border-white border-2 p-2`}
            to="/search "
          >
            <IoIosSearch />
          </NavLink>
          <NavLink
            className={`rounded-full border-white border-2 p-2`}
            to="/cart"
          >
            <FaCartPlus />
          </NavLink>
        </div>
      </div>
      <div className="flex md:hidden">
        <GiHamburgerMenu
          onClick={() => setIsOpen(!isOpen)}
          className="text-4xl cursor-pointer"
        />
      </div>

      {isOpen && (
        <div className="flex flex-col border-b-2 border-black gap-4 justify-center items-center text-sm font-semibold absolute top-20 left-0 w-full bg-white text-black p-4 z-10">
          {navLinkss.map((item, i) => (
            <NavLink
              key={i}
              className={({ isActive }) =>
                ` border-[1px] hover:bg-black hover:text-white transition-all ease-in-out duration-500 p-2 rounded-md w-full border-black ${
                  isActive ? "rounded-full border-[1px] border-white p-2" : ""
                } `
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="hidden md:block">
            <div className="flex gap-4">
              <NavLink
                className={`rounded-full border-white border-2 p-2`}
                to="/search "
              >
                <IoIosSearch />
              </NavLink>
              <NavLink
                className={`rounded-full border-white border-2 p-2`}
                to="/cart"
              >
                <FaCartPlus />
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
