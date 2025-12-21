import React, { useState, useContext } from "react";
import { FiSettings,FiUser, FiLogOut,FiHome, FiUsers, FiBook, FiDollarSign, FiClipboard } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";
import LogOut from "../components/LogOut";
import { Link } from "react-router-dom";

const AdminSidebar = ({ onLogOutClick }) => {
  const [openStudents, setOpenStudents] = useState(false);
  const [openAcademics, setOpenAcademics] = useState(false);
  const [openFinance, setOpenFinance] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  
  const { admin } = useContext(AuthContext);

  return (
    <div className="min-h-screen w-64 bg-[#0f172a] border-r border-slate-800 backdrop-blur-md z-50 px-6 flex flex-col text-white pt-6">
      <h1 className="text-start text-teal-400 text-2xl font-bold tracking-tight mb-8">
        Admin Sidebar
      </h1>

      <div className="flex-1 px-6 pt-2 flex flex-col gap-4 overflow-y-auto">

        {/* Dashboard */}
        <Link to="" className="flex items-center gap-2 hover:text-teal-400 transition">
          <FiHome /> Dashboard
        </Link>

        {/* Students Dropdown */}
        <div>
          <button
            onClick={() => setOpenStudents(!openStudents)}
            className="flex items-center gap-2 w-full text-start hover:text-teal-400 transition"
          >
            <FiUsers /> Students
          </button>

          {openStudents && (
            <div className="ml-6 mt-2 flex flex-col gap-2 text-slate-300">
              <Link to="/admin/students" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiUsers /> View Students
              </Link>
              <Link to="students/add" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiUsers /> Add Student
              </Link>
            </div>
          )}
        </div>

        {/* Academics Dropdown */}
        <div>
          <button
            onClick={() => setOpenAcademics(!openAcademics)}
            className="flex items-center gap-2 w-full text-start hover:text-teal-400 transition"
          >
            <FiBook /> Academics
          </button>

          {openAcademics && (
            <div className="ml-6 mt-2 flex flex-col gap-2 text-slate-300">
              <Link to="classes" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiBook /> Classes
              </Link>
              <Link to="subjects" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiBook /> Subjects
              </Link>
            </div>
          )}
        </div>

        {/* Finance Dropdown */}
        <div>
          <button
            onClick={() => setOpenFinance(!openFinance)}
            className="flex items-center gap-2 w-full text-start hover:text-teal-400 transition"
          >
            <FiDollarSign /> Finance
          </button>

          {openFinance && (
            <div className="ml-6 mt-2 flex flex-col gap-2 text-slate-300">
              <Link to="payments" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiDollarSign /> Payments
              </Link>
              <Link to="invoices" className="flex items-center gap-2 hover:text-teal-400 transition">
                <FiDollarSign /> Invoices
              </Link>
            </div>
          )}
        </div>

        {/* Attendance */}
        <Link to="attendance" className="flex items-center gap-2 hover:text-teal-400 transition">
          <FiClipboard /> Attendance
        </Link>

      </div>
      <div className="flex items-center flex-col gap-2">
        <div className="rounded-full h-16 w-16 bg-teal-400"></div>
        <h2 className="text-white font-semibold">{admin?.role}</h2>
      </div>

      {/* SETTINGS BUTTON */}
       <div className="px-6 py-4">
    <button
      onClick={() => setOpenSettings(!openSettings)}
      className="flex items-center gap-2 w-full bg-teal-500 px-4 py-2 rounded-lg hover:bg-teal-600 shadow transition"
    >
      <FiSettings /> Settings
    </button>

    {openSettings && (
      <div className="ml-6 mt-2 flex flex-col gap-2 text-slate-300">
        <Link to="/admin/settings" className="flex items-center gap-2 hover:text-teal-400 transition">
          <FiUser /> Settings
        </Link>
        <button onClick={onLogOutClick} className="flex items-center gap-2 hover:text-teal-400 transition">
          <FiLogOut /> Logout
        </button >
      </div>
    )}
  </div>
    </div>

  );
};

export default AdminSidebar;
