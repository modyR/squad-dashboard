'use client';

import { useState, useEffect } from 'react';
import Upload from '../../components/Upload';

export default function CategoriesTable() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch('/api/categories');
    if (response.ok) {
      const data = await response.json();
      setCategories(data);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this category?')) {
      const response = await fetch(`/api/categories?id=${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchCategories();
      }
    }
  };

  const handleUpdate = async (updatedCategory) => {
    const response = await fetch(`/api/categories?id=${updatedCategory.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedCategory),
    });

    if (response.ok) {
      setEditingCategory(null);
      fetchCategories();
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 text-sm">
      {editingCategory && (
        <EditCategoryForm
          category={editingCategory}
          onCancel={() => setEditingCategory(null)}
          onSave={handleUpdate}
        />
      )}

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Categories</h1>
        <a
          href="/categories"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Category
        </a>
      </div>

      <table className="table-auto w-full border-collapse border border-gray-200 mb-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Title</th>
            <th className="border p-2">Slug</th>
            <th className="border p-2">Order</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td className="border p-2">{category.title}</td>
              <td className="border p-2">{category.slug}</td>
              <td className="border p-2">{category.order}</td>
              <td className="border p-2">{category.description || '-'}</td>
              <td className="border p-2">
                <button
                  onClick={() => setEditingCategory(category)}
                  className="bg-yellow-500 text-white px-2 py-1 mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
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

function EditCategoryForm({ category, onCancel, onSave }) {
  const [title, setTitle] = useState(category.title);
  const [description, setDescription] = useState(category.description || '');
  const [slug, setSlug] = useState(category.slug);
  const [order, setOrder] = useState(category.order || 0);
  const [isClient, setIsClient] = useState(!!category.clientLogo);
  const [clientLogo, setClientLogo] = useState(category.clientLogo || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...category,
      title,
      description,
      slug,
      order: isClient ? order : 0,
      ...(isClient && clientLogo && { clientLogo }),
      ...(!isClient && { clientLogo: null }),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-sm border p-4 bg-gray-100 rounded mb-6"
    >
      <h2 className="text-xl font-bold mb-4">Edit Category</h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block font-medium">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 h-28 resize-y"
        />
      </div>

      {/* Slug */}
      <div className="mb-4">
        <label className="block font-medium">Slug</label>
        <input
          type="text"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      {/* Client Checkbox */}
      <div className="mb-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isClient}
            onChange={(e) => setIsClient(e.target.checked)}
            className="w-5 h-5"
          />
          <span className="font-medium">Client</span>
        </label>
      </div>

      {/* Order - Only show when client checkbox is checked */}
      {isClient && (
        <div className="mb-4">
          <label className="block font-medium">Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(parseInt(e.target.value) || 0)}
            className="w-full border p-2"
          />
        </div>
      )}

      {/* Client Logo Upload - Only show when client checkbox is checked */}
      {isClient && (
        <div className="mb-4">
          <label className="block font-medium mb-2">Add Client Logo</label>
          <Upload onFilesUpload={(urls) => {
            if (Array.isArray(urls) && urls.length > 0) {
              setClientLogo(urls[0]);
            } else if (typeof urls === 'string') {
              setClientLogo(urls);
            }
          }} />
          {clientLogo && (
            <div className="mt-2">
              <img
                src={clientLogo}
                alt="Client Logo"
                className="w-32 h-32 object-cover border rounded"
              />
            </div>
          )}
        </div>
      )}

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




