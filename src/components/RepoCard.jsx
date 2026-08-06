import React from "react";
import { Link } from "react-router-dom";

const RepoCard = (repo) => {
  return (
    <div className="h-50 rounded-xl bg-emerald-600 w-45 flex flex-col justify-between p-3.5">
      <div>
        <h2 className="text-xl font-bold capitalize">{repo.elem.name}</h2>
        <h4 className="text-xs">
          {repo.elem.description} <br />⭐ {repo.elem.stargazers_count}
        </h4>
      </div>
      <Link
        to={`/repository/${repo.elem.owner.login}/${repo.elem.name}`}
        className="flex items-center justify-center hover:text-blue-800 font-semibold"
      >
        [ View Details ]
      </Link>
    </div>
  );
};

export default RepoCard;
