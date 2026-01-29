import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6 flex-1 bg-gray-50">
          <h1 className="text-2xl font-bold mb-4">🎉 Welcome to EventHub</h1>
          <p>Select an option from the sidebar to get started.</p>
          <Outlet /> {/* Nested routes content will render here */}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
