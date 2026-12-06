"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Upload from '../../components/Upload';

interface AboutData {
  id: string;
  mainImage: string;
  whatWeDoImage: string;
  whatWeDoTitle: string;
  whatWeDoDescription: string;
  aboutUsImage: string;
  aboutUsTitle: string;
  aboutUsDescription: string;
  createdAt: string;
  updatedAt: string;
}

export default function AboutManagement() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    mainImage: '',
    whatWeDoImage: '',
    whatWeDoTitle: '',
    whatWeDoDescription: '',
    aboutUsImage: '',
    aboutUsTitle: '',
    aboutUsDescription: '',
  });

  const fetchAbout = async () => {
    try {
      const response = await fetch('/api/about');
      const result = await response.json();
      
      if (result.success) {
        const first = (result.data && result.data[0]) || null;
        setAbout(first);
        if (first) {
          setForm({
            mainImage: first.mainImage || '',
            whatWeDoImage: first.whatWeDoImage || '',
            whatWeDoTitle: first.whatWeDoTitle || '',
            whatWeDoDescription: first.whatWeDoDescription || '',
            aboutUsImage: first.aboutUsImage || '',
            aboutUsTitle: first.aboutUsTitle || '',
            aboutUsDescription: first.aboutUsDescription || '',
          });
        }
      }
    } catch (error) {
      console.error('Error fetching about data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleSave = async () => {
    try {
      setUploading(true);
      const method = about ? 'PUT' : 'POST';
      const url = about ? `/api/about/${about.id}` : '/api/about';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        await fetchAbout();
        alert('About content saved successfully!');
      } else {
        alert('Error saving About content: ' + result.error);
      }
    } catch (error) {
      console.error('Error saving About content:', error);
      alert('Error saving About content');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!about) return;
    if (!confirm('Are you sure you want to delete About content?')) {
      return;
    }

    try {
      const response = await fetch(`/api/about/${about.id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (result.success) {
        setAbout(null);
        alert('About content deleted successfully!');
      } else {
        alert('Error deleting image: ' + result.error);
      }
    } catch (error) {
      console.error('Error deleting About content:', error);
      alert('Error deleting About content');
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">About Content Management</h1>
        <p className="text-gray-600">Manage images and text for the About section</p>
      </div>

      {/* Edit Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Edit About Content</h2>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Main Image</h3>
            <Upload
              onFilesUpload={(urls: string[]) => {
                if (urls && urls.length > 0) {
                  setForm((prev) => ({ ...prev, mainImage: urls[0] }));
                }
              }}
            />
            {form.mainImage && (
              <div className="mt-2 relative w-full aspect-square max-w-md">
                <Image
                  src={form.mainImage}
                  alt="Main image preview"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-2">What We Do</h3>
            <Upload
              onFilesUpload={(urls: string[]) => {
                if (urls && urls.length > 0) {
                  setForm((prev) => ({ ...prev, whatWeDoImage: urls[0] }));
                }
              }}
            />
            {form.whatWeDoImage && (
              <div className="mt-2 relative w-full aspect-square max-w-md mb-2">
                <Image
                  src={form.whatWeDoImage}
                  alt="What We Do image preview"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            )}
            <input
              type="text"
              placeholder="What We Do title"
              value={form.whatWeDoTitle}
              onChange={(e) => setForm({ ...form, whatWeDoTitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            />
            <textarea
              placeholder="What We Do description"
              value={form.whatWeDoDescription}
              onChange={(e) => setForm({ ...form, whatWeDoDescription: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">About Us</h3>
            <Upload
              onFilesUpload={(urls: string[]) => {
                if (urls && urls.length > 0) {
                  setForm((prev) => ({ ...prev, aboutUsImage: urls[0] }));
                }
              }}
            />
            {form.aboutUsImage && (
              <div className="mt-2 relative w-full aspect-square max-w-md mb-2">
                <Image
                  src={form.aboutUsImage}
                  alt="About Us image preview"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            )}
            <input
              type="text"
              placeholder="About Us title"
              value={form.aboutUsTitle}
              onChange={(e) => setForm({ ...form, aboutUsTitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            />
            <textarea
              placeholder="About Us description"
              value={form.aboutUsDescription}
              onChange={(e) => setForm({ ...form, aboutUsDescription: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              {about ? 'Update About' : 'Create About'}
            </button>
            {about && (
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Delete About
              </button>
            )}
          </div>
        </div>

        {uploading && (
          <div className="mt-4 text-center text-blue-600">
            Saving...
          </div>
        )}
      </div>

      {!about && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No About content saved yet</p>
          <p className="text-gray-400 text-sm">Fill the form above and click &quot;Create About&quot; to get started</p>
        </div>
      )}
    </div>
  );
}
