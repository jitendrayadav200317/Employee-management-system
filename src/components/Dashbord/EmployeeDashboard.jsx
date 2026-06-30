import React from "react";
import Header from "../other/Header.jsx";
import TaskListNumber from "../other/TaskListNumber.jsx";
import TaskList from "../TaskList/TaskList.jsx";

const EmployeeDashboard = () => {
  return (
    <div className="flex flex-col bg-[#1c1c1c] p-20 h-screen">
      <Header />
      <TaskListNumber />
      <TaskList />
    </div>
  );
};

export default EmployeeDashboard;
