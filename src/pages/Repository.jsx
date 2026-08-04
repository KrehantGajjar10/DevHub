import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MoveLeft } from "lucide-react";

const Repository = () => {
  const navigate = useNavigate();
  const {owner,name} = useParams();
  
  const backToExplore =()=>{
    navigate("/explore")
  }
  return (
    <div className="flex-col flex p-5 w-55">
      <button onClick={backToExplore} className="flex items-center hover:opacity-90 active:scale-95 hover:bg-neutral-800 border p-1 pl-3">
        <MoveLeft size={22} strokeWidth={3.75} />
        <div className=" px-4 py-2">
          <h2>Back to Explore</h2>
        </div>
      </button>
      <br />
      <h4 className="text-m capitalize">{name}</h4>
      <br />
      <h4 className="text-m first-letter:uppercase">
        {owner}'s JavaScript library
      </h4>
      <br />
      <h4 className="text-m">⭐ Stars</h4>
      <h4 className="text-m">🍴 Forks</h4>
      <h4 className="text-m">🐛 Issues</h4>
      <h4 className="text-m">👁 Watchers</h4>
      <br />
      <h4 className="text-m">Language: JavaScript</h4>
      <br />
      <h4 className="text-m">Topics:</h4>
      <h4 className="text-m">react</h4>
      <h4 className="text-m">javascript</h4>
      <h4 className="text-m">frontend</h4>
      <br />
      <h4 className="text-m">[ View on GitHub ]</h4>
      <h4 className="text-m">[ Save Repository ]</h4>
    </div>
  );
};

export default Repository;
