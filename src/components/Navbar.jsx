import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-emerald-800 flex justify-between items-center h-18 px-8">
      <h2 className="text-4xl font-bold">DevHub</h2>
      <div className="flex gap-20">
        <Link
          to="/"
          className="text-2xl font-bold hover:text-red-600 hover:cursor-pointer"
        >
          Home
        </Link>
        <Link
          to="/explore"
          className="text-2xl font-bold hover:text-red-600 hover:cursor-pointer"
        >
          Explore
        </Link>
        <Link
          to="/developer"
          className="text-2xl font-bold hover:text-red-600 hover:cursor-pointer"
        >
          Developers
        </Link>
        <Link
          to="/saved"
          className="text-2xl font-bold hover:text-red-600 hover:cursor-pointer"
        >
          Saved
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
