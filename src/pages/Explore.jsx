import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getData } from "../services/githubApi";
import RepoCard from "../components/RepoCard";

const Explore = () => {
  const [repoData, setRepoData] = useState([]);
  const [search, setSearch] = useState("");

  const testApi = async () => {
    const data = await getData();
    setRepoData(data);
  };

  useEffect(() => {
    testApi();
  }, []);

  const filteredRepos = repoData.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <div className=" h-15 flex justify-center items-center mt-5 mb-5">
        <input
          className=" rounded-xl border border-white px-5 py-2 mr-5 w-95"
          type="text"
          placeholder="Search Repository..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className=" rounded-xl border border-white hover:bg-neutral-800 active:scale-95 hover:text-green-600 px-5 py-2"
          type="submit"
        >
          Search
        </button>
      </div>
      <div className="flex gap-10 text-black flex-wrap pl-10">
        {filteredRepos.map((elem, idx) => {
          return (
            <div key={idx}>
              <RepoCard elem={elem} />;
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Explore;
