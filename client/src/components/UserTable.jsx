import React, { useState, useEffect } from "react";
import { fetchUsers, updateUser, deleteUser, deleteMultipleUsers } from "../api";

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await fetchUsers();
    setUsers(res.data);
  };

  const handleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSelectAll = () => {
    if (selectedIds.length === users.length) setSelectedIds([]);
    else setSelectedIds(users.map(u => u._id));
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    await deleteMultipleUsers(selectedIds);
    setSelectedIds([]);
    loadUsers();
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const sortedUsers = [...users].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const paginatedUsers = sortedUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  return (
    <div className="p-6 bg-white rounded shadow">
      <div className="flex justify-between mb-4">
        <button onClick={handleBulkDelete} className="bg-red-500 text-white px-3 py-1 rounded">Delete Selected</button>
        <div>
          Page {currentPage} / {totalPages}
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="ml-2 px-2 bg-gray-200 rounded">Prev</button>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="ml-1 px-2 bg-gray-200 rounded">Next</button>
        </div>
      </div>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border"><input type="checkbox" onChange={handleSelectAll} checked={selectedIds.length === users.length && users.length > 0}/></th>
            <th className="p-2 border cursor-pointer" onClick={() => handleSort("name")}>Name</th>
            <th className="p-2 border cursor-pointer" onClick={() => handleSort("email")}>Email</th>
            <th className="p-2 border cursor-pointer" onClick={() => handleSort("phone")}>Phone</th>
            <th className="p-2 border cursor-pointer" onClick={() => handleSort("age")}>Age</th>
            <th className="p-2 border cursor-pointer" onClick={() => handleSort("fatherPhone")}>Father's Number</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.map(u => (
            <tr key={u._id} className="text-center">
              <td className="p-2 border"><input type="checkbox" checked={selectedIds.includes(u._id)} onChange={() => handleSelect(u._id)}/></td>
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">{u.phone}</td>
              <td className="p-2 border">{u.age}</td>
              <td className="p-2 border">{u.fatherPhone}</td>
              <td className="p-2 border">
                <button onClick={() => { const newName = prompt("Update name", u.name); if(newName) { updateUser(u._id, {...u, name:newName}).then(loadUsers) } }} className="bg-yellow-400 px-2 py-1 rounded mr-2">Edit</button>
                <button onClick={() => handleDelete(u._id)} className="bg-red-500 px-2 py-1 rounded text-white">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
