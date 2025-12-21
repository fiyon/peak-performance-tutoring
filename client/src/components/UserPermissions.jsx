import React, { useState } from "react";
import { HiChevronDown, HiChevronRight } from "react-icons/hi";
import { FiSearch } from "react-icons/fi";
import { FaTrash, FaUserPlus, FaEdit } from "react-icons/fa";

const UserPermissions = () => {
  const [openUsers, setOpenUsers] = useState(false);
  const [openAddUser, setOpenAddUser] = useState(false);
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Peter Mwangi",
      email: "peter@peak.co.ke",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Tutor",
      email: "jane@peak.co.ke",
      role: "Tutor",
      status: "Active",
    },
    {
      id: 3,
      name: "Mary Parent",
      email: "mary@parent.com",
      role: "Parent",
      status: "Pending Invite",
    },
  ]);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "Parent",
  });

  const roles = [
    "Super Admin",
    "Admin",
    "Finance Manager",
    "Academic Lead",
    "Program Manager",
    "Tutor",
    "Parent",
    "Viewer",
  ];

  // Add user action
  const addUser = () => {
    if (!newUser.name || !newUser.email) return;

    setUsers([
      ...users,
      {
        id: Date.now(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        status: "Pending Invite",
      },
    ]);

    setOpenAddUser(false);
    setNewUser({ name: "", email: "", role: "Parent" });
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div>
      {/* SECTION HEADER */}
      <h3
        onClick={() => setOpenUsers(!openUsers)}
        className="flex items-center gap-2 text-xl cursor-pointer font-bold mb-4"
      >
        Users & Permissions
        {openUsers ? <HiChevronDown /> : <HiChevronRight />}
      </h3>

      {openUsers && (
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
          {/* Search + Add */}
          <div className="flex justify-between mb-4">
            <div className="flex items-center gap-2 border border-slate-700 px-2 rounded-lg">
              <FiSearch className="text-white" />
              <input
                type="text"
                className="bg-transparent outline-none text-white py-1 px-1"
                placeholder="Search user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              onClick={() => setOpenAddUser(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              <FaUserPlus /> Add User
            </button>
          </div>

          {/* USERS TABLE */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-3 py-2 text-left text-white text-sm font-semibold">
                    Name
                  </th>
                  <th className="px-3 py-2 text-left text-white text-sm font-semibold">
                    Email
                  </th>
                  <th className="px-3 py-2 text-left text-white text-sm font-semibold">
                    Role
                  </th>
                  <th className="px-3 py-2 text-left text-white text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-3 py-2"></th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {users
                  .filter(
                    (u) =>
                      u.name.toLowerCase().includes(search.toLowerCase()) ||
                      u.email.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-slate-800 transition border border-transparent hover:border-teal-800"
                    >
                      <td className="px-3 py-2 text-white">{user.name}</td>
                      <td className="px-3 py-2 text-white">{user.email}</td>
                      <td className="px-3 py-2 text-white">{user.role}</td>
                      <td className="px-3 py-2 text-green-400 font-semibold">
                        {user.status}
                      </td>

                      <td className="px-3 py-2 flex gap-2 justify-end">
                        <button className="text-yellow-400">
                          <FaEdit />
                        </button>

                        <button
                          onClick={() => deleteUser(user.id)}
                          className="text-red-500"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* Add User Modal */}
          {openAddUser && (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
              <div className="bg-slate-800 rounded-lg p-6 w-96 space-y-4 border border-slate-700">
                <h2 className="text-lg font-semibold text-white">
                  Add New User
                </h2>

                <input
                  type="text"
                  placeholder="Full name"
                  className="p-2 w-full rounded bg-slate-900 border border-slate-600 text-white"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                />

                <input
                  type="email"
                  placeholder="Email address"
                  className="p-2 w-full rounded bg-slate-900 border border-slate-600 text-white"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                />

                {/* ROLE SELECT */}
                <select
                  className="p-2 w-full rounded bg-slate-900 border border-slate-600 text-white"
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>

                {/* Buttons */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setOpenAddUser(false)}
                    className="px-4 py-1 bg-slate-700 rounded text-white"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={addUser}
                    className="px-4 py-1 bg-green-600 rounded text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserPermissions;
