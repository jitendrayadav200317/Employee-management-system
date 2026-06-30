import React from "react";

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="overflow-x-auto h-[55%] flex items-center justify-start gap-5  w-full mt-10 flex-nowrap"
    >
      <div className="flex-shrink-0 h-full w-2xs p-5 bg-red-400 rounded-xl">
        <div className="flex justify-between">
          <h3 className="bg-red-500 text-sm px-3 py-1 rounded">hign</h3>
          <h4 className="">10 fub 2025</h4>
        </div>
        <h2 className="mt-5 text-xl font-semibold">make a full stack application</h2>
        <p className="text-sm mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, nobis!</p>
      </div>
    </div>
  );
};

export default TaskList;
