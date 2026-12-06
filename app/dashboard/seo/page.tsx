"use client";

import { useState, useEffect } from 'react';

interface SeoData {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export default function SeoManagement() {
  const [seo, setSeo] = useState<SeoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
  });

  const fetchSeo = async () => {
    try {
      const response = await fetch('/api/seo');
      const result = await response.json();
      
      if (result.success) {
        const first = (result.data && result.data[0]) || null;
        setSeo(first);
        if (first) {
          setForm({
            title: first.title || '',
            description: first.description || '',
          });
        }
      }
    } catch (error) {
      console.error('Error fetching SEO data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeo();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      const method = seo ? 'PUT' : 'POST';
      const url = seo ? `/api/seo/${seo.id}` : '/api/seo';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        await fetchSeo();
        alert('SEO content saved successfully!');
      } else {
        alert('Error saving SEO content: ' + result.error);
      }
    } catch (error) {
      console.error('Error saving SEO content:', error);
      alert('Error saving SEO content');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!seo) return;
    if (!confirm('Are you sure you want to delete SEO content?')) {
      return;
    }

    try {
      const response = await fetch(`/api/seo/${seo.id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (result.success) {
        setSeo(null);
        setForm({ title: '', description: '' });
        alert('SEO content deleted successfully!');
      } else {
        alert('Error deleting SEO content: ' + result.error);
      }
    } catch (error) {
      console.error('Error deleting SEO content:', error);
      alert('Error deleting SEO content');
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-64 mb-6"></div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="h-4 bg-gray-300 rounded w-32 mb-4"></div>
            <div className="h-10 bg-gray-300 rounded mb-4"></div>
            <div className="h-24 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">SEO Management</h1>
        <p className="text-gray-600">Manage SEO title and description for your website</p>
      </div>

      {/* Edit Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Edit SEO Content</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="SEO title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="mt-1 text-sm text-gray-500">
              This will be used as the page title and in search engine results
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="SEO description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
            />
            <p className="mt-1 text-sm text-gray-500">
              This will be used as the meta description in search engine results (recommended: 150-160 characters)
            </p>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : seo ? 'Update SEO' : 'Create SEO'}
            </button>
            {seo && (
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Delete SEO
              </button>
            )}
          </div>
        </div>
      </div>

      {!seo && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No SEO content saved yet</p>
          <p className="text-gray-400 text-sm">Fill the form above and click &quot;Create SEO&quot; to get started</p>
        </div>
      )}
    </div>
  );
}
