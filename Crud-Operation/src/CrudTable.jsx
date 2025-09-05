import React, { useState } from "react";

export default function CrudTable() {
  const [users, setUsers] = useState([
    { id: 1, name: "Mathi", age: 21, skills: "MongoDB", designation: "Web Developer", address: "Trichy" },
    { id: 2, name: "Arun", age: 23, skills: "Java", designation: "Java Full Stack Developer", address: "Pudukkottai" },
    { id: 3, name: "Manikandan", age: 22, skills: "Python", designation: "Python Full Stack Developer", address: "Madurai" },
    { id: 4, name: "Vishnu", age: 23, skills: "UI/UX", designation: "Web Designer", address: "Viralimalai" },
  ]);

  const [formData, setFormData] = useState({ id: null, name: "", age: "", skills: "", designation: "", address: "" });
  const [isEditing, setIsEditing] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new user
  const handleAdd = () => {
    if (!formData.name || !formData.age) return;
    setUsers([...users, { ...formData, id: Date.now() }]);
    setFormData({ id: null, name: "", age: "", skills: "", designation: "", address: "" });
  };

  // Edit user
  const handleEdit = (user) => {
    setFormData(user);
    setIsEditing(true);
  };

  // Update user
  const handleUpdate = () => {
    setUsers(users.map((u) => (u.id === formData.id ? formData : u)));
    setFormData({ id: null, name: "", age: "", skills: "", designation: "", address: "" });
    setIsEditing(false);
  };

  // Delete user
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">React CRUD Table</h1>

      {/* Add / Edit Form */}
      <div className="flex flex-wrap gap-2 mb-6">
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="border p-2 rounded w-40" />
        <input name="age" placeholder="Age" value={formData.age} onChange={handleChange} className="border p-2 rounded w-20" />
        <input name="skills" placeholder="Skills" value={formData.skills} onChange={handleChange} className="border p-2 rounded w-32" />
        <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} className="border p-2 rounded w-40" />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} className="border p-2 rounded w-32" />

        {isEditing ? (
          <button onClick={handleUpdate} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
            Update
          </button>
        ) : (
          <button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
            Add New
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border p-3">Name</th>
              <th className="border p-3">Age</th>
              <th className="border p-3">Skills</th>
              <th className="border p-3">Designation</th>
              <th className="border p-3">Address</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="text-center odd:bg-white even:bg-gray-50">
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.age}</td>
                <td className="border p-2">{u.skills}</td>
                <td className="border p-2">{u.designation}</td>
                <td className="border p-2">{u.address}</td>
                <td className="border p-2 flex justify-center gap-2">
                  <button onClick={() => handleEdit(u)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(u.id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-gray-500 text-center">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
