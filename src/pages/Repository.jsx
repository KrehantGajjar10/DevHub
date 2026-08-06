import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import { getData } from "../services/githubApi";

const Repository = () => {
  const navigate = useNavigate();

  const { owner, name } = useParams();
  const [repoData, setRepoData] = useState([]);

  const testApi = async () => {
    const data = await getData();
    setRepoData(data);
  };

  const backToExplore = () => {
    navigate("/explore");
  };

  return (
    <div>
      <button onClick={testApi}>Fetch</button>
      {repoData.map((elem, idx) => {
        console.log(elem);

        if (owner == elem.owner.login && name == elem.name) {
          return (
            <div key={idx} className="flex-col flex p-5 w-55">
              <button
                onClick={backToExplore}
                className="flex items-center hover:opacity-90 active:scale-95 hover:bg-neutral-800 border p-1 pl-3"
              >
                <MoveLeft size={22} strokeWidth={3.75} />
                <div className=" px-4 py-2">
                  <h2>Back to Explore</h2>
                </div>
              </button>
              <br />
              <h4 className="text-m capitalize">{name}</h4>
              <br />
              <h4 className="text-m first-letter:uppercase">
                {elem.description}
              </h4>
              <br />
              <h4 className="text-m">{elem.stargazers_count} ⭐ Stars</h4>
              <h4 className="text-m">{elem.forks} 🍴 Forks</h4>
              <h4 className="text-m">{elem.open_issues} 🐛 Issues</h4>
              <h4 className="text-m">{elem.watchers} 👁 Watchers</h4>
              <br />
              <h4 className="text-m">Language: {elem.language}</h4>
              <br />
              <h4 className="text-m font-bold">Topics:</h4>
              <h4 className="text-m capitalize">
                {elem.topics.map((topicelem) => {
                  return <h4 className="text-m">{topicelem}</h4>;
                })}
              </h4>
              <br />
              <h4 className="text-m">[ View on GitHub ]</h4>
              <h4 className="text-m">[ Save Repository ]</h4>
            </div>
          );
        }
      })}
    </div>
  );
};

export default Repository;
