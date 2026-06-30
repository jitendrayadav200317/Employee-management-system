import React from "react";

const Header = () => {
  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        hello <br />
        <span className="text-3xl font-semibold"> jitendera 👋</span>
      </h1>
      <button className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600">
        Log Out
      </button>
    </div>
  );
};

export default Header;
