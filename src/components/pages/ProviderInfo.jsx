import React, { useState } from 'react';

const ProviderInfo = () => {
  const [providers, setProviders] = useState([
    { id: 1, name: "Alice Smith", service: "Plumbing", phone: "123-456-7890", status: "Active" },
    { id: 2, name: "Bob Johnson", service: "Electrical", phone: "987-654-3210", status: "Inactive" },
    { id: 3, name: "Charlie Brown", service: "Cleaning", phone: "555-555-5555", status: "Active" },
  ]);

  const handleEdit = (id) => {
    const provider = providers.find(p => p.id === id);
    const newName = window.prompt("Edit provider name:", provider.name);
    if (newName && newName.trim() !== "") {
      setProviders(providers.map(p => p.id === id ? { ...p, name: newName } : p));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this provider?")) {
      setProviders(providers.filter(p => p.id !== id));
    }
  };

  const handleAddNew = () => {
    const newName = window.prompt("Enter new provider name:");
    if (newName && newName.trim() !== "") {
      const newProvider = {
        id: providers.length > 0 ? Math.max(...providers.map(p => p.id)) + 1 : 1,
        name: newName,
        service: "General",
        phone: "000-000-0000",
        status: "Active"
      };
      setProviders([...providers, newProvider]);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-2 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Provider Information</h2>
        <button 
          onClick={handleAddNew}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow hover:bg-blue-700 transition font-medium text-sm"
        >
          + Add New Provider
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
              <th className="p-4 border-b font-semibold">ID</th>
              <th className="p-4 border-b font-semibold">Name</th>
              <th className="p-4 border-b font-semibold">Service</th>
              <th className="p-4 border-b font-semibold">Phone</th>
              <th className="p-4 border-b font-semibold">Status</th>
              <th className="p-4 border-b font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {providers.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">No providers found.</td>
              </tr>
            ) : providers.map((provider) => (
              <tr key={provider.id} className="hover:bg-blue-50 transition border-b border-gray-50">
                <td className="p-4 font-medium text-gray-900">{provider.id}</td>
                <td className="p-4 font-medium">{provider.name}</td>
                <td className="p-4">
                  <span className="bg-indigo-50 text-indigo-700 py-1 px-3 rounded-full text-xs font-semibold border border-indigo-100">{provider.service}</span>
                </td>
                <td className="p-4">{provider.phone}</td>
                <td className="p-4">
                  <span className={`py-1 px-3 rounded-full text-xs font-semibold border ${provider.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                    {provider.status}
                  </span>
                </td>
                <td className="p-4 flex justify-center space-x-4">
                  <button 
                    onClick={() => handleEdit(provider.id)}
                    className="text-blue-600 hover:text-blue-800 font-semibold transition flex items-center gap-1"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(provider.id)}
                    className="text-red-600 hover:text-red-800 font-semibold transition flex items-center gap-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProviderInfo;
