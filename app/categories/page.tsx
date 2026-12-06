"use client";

import { useState } from "react";
import Upload from "../components/Upload";

export default function AddCategory() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [order, setOrder] = useState(0);
  const [clientLogo, setClientLogo] = useState("");

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !slug) {
      alert("Please fill in title and slug");
      return;
    }

    const payload = {
      title,
      description,
      slug,
      order: isClient ? order : 0,
      ...(isClient && clientLogo && { clientLogo }),
    };

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Category added successfully!");
        window.location.href = "/dashboard/categories";
      } else {
        alert("Failed to add Category");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Add New Category</h1>

      {/* Title */}
      <label className="block text-lg font-bold mb-2">Title</label>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 mb-4"
        required
      />

      {/* Description */}
      <label className="block text-lg font-bold mb-2">Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-2 mb-4"
        rows={6}
        placeholder="Write your category description here..."
      />

      {/* Slug */}
      <label className="block text-lg font-bold mb-2">Slug</label>
      <input
        type="text"
        placeholder="slug"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        className="w-full border p-2 mb-4"
        required
      />

      {/* Client Checkbox */}
      <div className="mb-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isClient}
            onChange={(e) => setIsClient(e.target.checked)}
            className="w-5 h-5"
          />
          <span className="text-lg font-bold">Client</span>
        </label>
      </div>

      {/* Order - Only show when client checkbox is checked */}
      {isClient && (
        <div className="mb-4">
          <label className="block text-lg font-bold mb-2">Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(parseInt(e.target.value) || 0)}
            className="w-full border p-2 mb-4"
          />
        </div>
      )}

      {/* Client Logo Upload - Only show when client checkbox is checked */}
      {isClient && (
        <div className="mb-4">
          <label className="block text-lg font-bold mb-2">Add Client Logo</label>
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

      {/* Submit */}
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Save Category
      </button>
    </form>
  );
}




