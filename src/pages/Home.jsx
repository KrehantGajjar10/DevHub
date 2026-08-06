import React from "react";
import { Compass, UsersRound, Search, Bookmark, Quote } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-[85vh] text-white px-4 py-4 flex flex-col justify-evenly overflow-hidden">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold">
          Welcome to <span className="text-green-500">DevHub</span>
        </h1>

        <p className="mt-4 text-lg text-gray-300 max-w-2xl leading-6">
          Discover amazing GitHub repositories and awesome developers.
          <br />
          Search, explore and save your favorite projects all in one place.
        </p>

        <div className="flex justify-center gap-6 mt-6">
          <button className="flex items-center gap-3 bg-green-700 px-8 py-4 rounded-xl hover:bg-green-600 transition">
            <Compass size={22} />
            Explore Repositories
          </button>

          <button className="flex items-center gap-3 border border-green-700 px-8 py-4 rounded-xl hover:bg-green-700/20 transition">
            <UsersRound size={22} />
            Find Developers
          </button>
        </div>
      </div>

      <section className="max-w-7xl mx-auto mt-5 w-full">
        <div className="flex items-center justify-center gap-6 mb-12">
          <div className="flex-1 h-px bg-green-700"></div>

          <h2 className="text-4xl font-bold">What you can do</h2>

          <div className="flex-1 h-px bg-green-700"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-gray-700 rounded-2xl p-5 text-center hover:border-green-500 transition duration-300">
            <div className="w-14 h-14 bg-green-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Search size={30} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Explore Repositories
            </h3>

            <p className="text-gray-400 leading-6">
              Search and discover thousands of GitHub repositories. Find
              projects that inspire you.
            </p>
          </div>

          <div className="border border-gray-700 rounded-2xl p-5 text-center hover:border-green-500 transition duration-300">
            <div className="w-14 h-14 bg-green-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <UsersRound size={30} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">Discover Developers</h3>

            <p className="text-gray-400 leading-6">
              Find GitHub developers, view their profiles, repositories and
              contributions.
            </p>
          </div>

          <div className="border border-gray-700 rounded-2xl p-5 text-center hover:border-green-500 transition duration-300">
            <div className="w-14 h-14 bg-green-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Bookmark size={30} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">Save Favorites</h3>

            <p className="text-gray-400 leading-6">
              Save repositories you love and access them anytime from your
              personal collection.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
