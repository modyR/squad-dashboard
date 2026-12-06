"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Upload from '../../components/Upload';

interface FeaturedProduct {
  id: string;
  title: string;
  image: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export default function FeaturedProductsManagement() {
  const [products, setProducts] = useState<FeaturedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadKey, setUploadKey] = useState(0); // Key to reset Upload component
  const [form, setForm] = useState({
    title: '',
    image: '',
    description: '',
  });

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/featuredproducts');
      const json = await res.json();
      if (json.success) setProducts(json.data || []);
    } catch (e) {
      console.error('Error fetching featured products:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleImageUpload = (imageUrls: string[]) => {
    if (imageUrls.length > 0) {
      setForm({ ...form, image: imageUrls[0] });
    }
  };

  const handleSave = async () => {
    if (!form.title || !form.image || !form.description) {
      alert('Please fill in all fields');
      return;
    }

    try {
      setUploading(true);
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `/api/featuredproducts/${editingId}` : '/api/featuredproducts';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        await fetchProducts();
        setForm({ title: '', image: '', description: '' });
        setEditingId(null);
        // Reset Upload component by changing key (only when creating new, not editing)
        if (!editingId) {
          setUploadKey(prev => prev + 1);
        }
        alert(editingId ? 'Featured product updated successfully!' : 'Featured product created successfully!');
      } else {
        alert('Error saving featured product: ' + result.error);
      }
    } catch (e) {
      console.error('Error saving featured product:', e);
      alert('Error saving featured product');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (product: FeaturedProduct) => {
    setForm({
      title: product.title,
      image: product.image,
      description: product.description,
    });
    setEditingId(product.id);
  };

  const handleCancel = () => {
    setForm({ title: '', image: '', description: '' });
    setEditingId(null);
    setUploadKey(prev => prev + 1); // Reset Upload component
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this featured product?')) return;
    try {
      const res = await fetch(`/api/featuredproducts/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        await fetchProducts();
        alert('Featured product deleted successfully!');
      } else {
        alert('Error deleting featured product: ' + json.error);
      }
    } catch (e) {
      console.error('Error deleting featured product:', e);
      alert('Error deleting featured product');
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-300 rounded-lg h-64"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Featured Products Management</h1>
        <p className="text-gray-600">Manage featured products for your website</p>
      </div>

      {/* Add/Edit Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? 'Edit Featured Product' : 'Add New Featured Product'}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Product title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image
            </label>
            {form.image && (
              <div className="mb-2">
                <Image
                  src={form.image}
                  alt="Preview"
                  width={200}
                  height={200}
                  className="object-cover rounded-md"
                />
              </div>
            )}
            <Upload key={uploadKey} onFilesUpload={handleImageUpload} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Product description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
            />
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              disabled={uploading}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
            </button>
            {editingId && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">{product.description}</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No featured products yet</p>
          <p className="text-gray-400 text-sm">Add your first featured product above</p>
        </div>
      )}
    </div>
  );
}
