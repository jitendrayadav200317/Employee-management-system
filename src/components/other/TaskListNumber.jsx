import React from "react";

const TaskListNumber = () => {
  return (
    <div className="flex mt-10 screen justify-between gap-5  ">
      <div className="py-5 px-10 w-1/2 bg-red-400 rounded-2xl">
        <h2 className="text-3xl font-semibold"> 0</h2>
        <h3 className=" text-xl font-medium">New task</h3>
      </div>
      <div className="py-5 px-10 w-1/2 bg-blue-400 rounded-2xl">
        <h2 className="text-3xl font-semibold"> 0</h2>
        <h3 className=" text-xl font-medium">New task</h3>
      </div>
      <div className="py-5 px-10 w-1/2 bg-green-400 rounded-2xl">
        <h2 className="text-3xl font-semibold"> 0</h2>
        <h3 className=" text-xl font-medium">New task</h3>
      </div>
      <div className="py-5 px-10 w-1/2 bg-yellow-400 rounded-2xl">
        <h2 className="text-3xl font-semibold"> 0</h2>
        <h3 className=" text-xl font-medium">New task</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
