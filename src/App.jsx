import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Developer from "./pages/Developer";
import Repository from "./pages/Repository";
import NotFound from "./pages/NotFound";
import Saved from "./pages/Saved";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/repository/:owner/:name" element={<Repository />} />
        <Route path="/developer" element={<Developer />} />
        <Route path="/saved" element={<Saved />} />

        <Route path="/*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
