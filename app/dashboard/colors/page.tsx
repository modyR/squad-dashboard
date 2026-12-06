'use client';

import { useState, useEffect } from 'react';

export default function ColorsTable() {
  const [colors, setColors] = useState([]);
  const [editingColor, setEditingColor] = useState(null);

  useEffect(() => {
    fetchColors();
  }, []);

  const fetchColors = async () => {
    const response = await fetch('/api/colors');
    if (response.ok) {
      const data = await response.json();
      setColors(data);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this color?')) {
      const response = await fetch(`/api/colors?id=${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchColors();
      }
    }
  };

  const handleUpdate = async (updatedColor) => {
    const response = await fetch(`/api/colors?id=${updatedColor.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedColor),
    });

    if (response.ok) {
      setEditingColor(null);
      fetchColors();
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 text-sm">
      {editingColor && (
        <EditColorForm
          color={editingColor}
          onCancel={() => setEditingColor(null)}
          onSave={handleUpdate}
        />
      )}

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Colors</h1>
        <a
          href="/colors"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Color
        </a>
      </div>

      <table className="table-auto w-full border-collapse border border-gray-200 mb-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Hex Code</th>
            <th className="border p-2">Preview</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {colors.map((color) => (
            <tr key={color.id}>
              <td className="border p-2">{color.name}</td>
              <td className="border p-2">{color.hexCode}</td>
              <td className="border p-2">
                <div
                  className="w-16 h-16 border border-gray-300 rounded mx-auto"
                  style={{ backgroundColor: color.hexCode }}
                />
              </td>
              <td className="border p-2">
                <button
                  onClick={() => setEditingColor(color)}
                  className="bg-yellow-500 text-white px-2 py-1 mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(color.id)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EditColorForm({ color, onCancel, onSave }) {
  const [name, setName] = useState(color.name);
  const [hexCode, setHexCode] = useState(color.hexCode);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...color,
      name,
      hexCode,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-sm border p-4 bg-gray-100 rounded mb-6"
    >
      <h2 className="text-xl font-bold mb-4">Edit Color</h2>

      {/* Name */}
      <div className="mb-4">
        <label className="block font-medium">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      {/* Hex Code */}
      <div className="mb-4">
        <label className="block font-medium">Hex Code</label>
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={hexCode}
            onChange={(e) => setHexCode(e.target.value)}
            className="w-full border p-2"
            required
            pattern="^#[0-9A-Fa-f]{6}$"
          />
          <div
            className="w-16 h-16 border border-gray-300 rounded"
            style={{ backgroundColor: hexCode }}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}














