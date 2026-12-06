"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Upload from '../../components/Upload';

interface OurClientImage {
  id: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export default function OurClientsManagement() {
  const [images, setImages] = useState<OurClientImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/ourclients');
      const json = await res.json();
      if (json.success) setImages(json.data || []);
    } catch (e) {
      console.error('Error fetching our clients images:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchImages(); }, []);

  const handleUpload = async (imageUrls: string[]) => {
    try {
      setUploading(true);
      for (let i = 0; i < imageUrls.length; i++) {
        const imageUrl = imageUrls[i];
        const res = await fetch('/api/ourclients', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageUrl }),
        });
        const json = await res.json();
        if (!json.success) console.error('Upload failed:', json.error);
      }
      await fetchImages();
      alert('Images uploaded successfully!');
    } catch (e) {
      console.error('Error uploading images:', e);
      alert('Error uploading images');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      const res = await fetch(`/api/ourclients/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        await fetchImages();
        alert('Image deleted successfully!');
      } else {
        alert('Error deleting image: ' + json.error);
      }
    } catch (e) {
      console.error('Error deleting image:', e);
      alert('Error deleting image');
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Clients Images Management</h1>
        <p className="text-gray-600">Manage images for the Our Clients section</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Upload New Image</h2>
        <Upload onFilesUpload={handleUpload} />
        {uploading && (
          <div className="mt-4 text-center text-blue-600">Uploading image...</div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image src={image.image} alt="Our client image" fill className="object-cover" />
            </div>
            <div className="p-4">
              <div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleDelete(image.id)}
                    className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No images uploaded yet</p>
          <p className="text-gray-400 text-sm">Upload your first Our Clients image above</p>
        </div>
      )}
    </div>
  );
}
