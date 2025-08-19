import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white ">
      <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
        <div className="logo font-bold text-white text-2xl">
          <span className="text-green-500"> &lt;</span>

          <span>Task</span>
          <span className="text-green-500">Man/&gt;</span>
        </div>
        <ul>
          <li className="flex gap-4 ">
            <Link className="hover:font-bold" to="/">
              Home
            </Link>
            <Link className="hover:font-bold" to="/about">
              About
            </Link>
            <Link className="hover:font-bold" to="/contact">
              Contact
            </Link>
          </li>
        </ul>
        
      </div>
    </nav>
  );
};

export default Navbar;
