import React from "react";
import { Link } from "react-router-dom";

const Explore = () => {
  return (
    <div>
      <div className=" h-15 flex justify-center items-center mt-5 mb-5">
        <input
          className=" rounded-xl border border-white px-5 py-2 mr-5 w-95"
          type="text"
          placeholder="Search Repository..."
        />
        <button
          className=" rounded-xl border border-white hover:bg-neutral-800 active:scale-95 hover:text-green-600 px-5 py-2"
          type="submit"
        >
          Search
        </button>
      </div>
      <div className="flex gap-10 text-black justify-start pl-10">
        <div className="h-50 rounded-xl bg-emerald-600 w-45 flex flex-col justify-between p-3.5">
          <div>
            <h2 className="text-xl font-bold">React</h2>
            <h4 className="text-m">
              JavaScript library <br />⭐ 245k
            </h4>
          </div>
          <Link
            to="/repository/facebook/react"
            className="flex items-center justify-center hover:text-blue-800 font-semibold"
          >
            [ View Details ]
          </Link>
        </div>
        <div className="h-50 rounded-xl bg-emerald-600 w-45 flex flex-col justify-between p-3.5">
          <div>
            <h2 className="text-xl font-bold">Node js</h2>
            <h4 className="text-m">
              JavaScript runtime <br />⭐ 245k
            </h4>
          </div>
          <Link
            to="/repository/nodejs/node"
            className="flex items-center justify-center hover:text-blue-800 font-semibold"
          >
            [ View Details ]
          </Link>
        </div>
        <div className="h-50 rounded-xl bg-emerald-600 w-45 flex flex-col justify-between p-3.5">
          <div>
            <h2 className="text-xl font-bold">Vue.js</h2>
            <h4 className="text-m">
              JavaScript framework <br />⭐ 207k
            </h4>
          </div>
          <Link
            to="/repository/vuejs/core"
            className="flex items-center justify-center hover:text-blue-800 font-semibold"
          >
            [ View Details ]
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Explore;
