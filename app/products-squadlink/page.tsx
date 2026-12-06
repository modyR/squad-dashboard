"use client";

import { useState, useEffect } from "react";
import Upload from "../components/Upload";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [colorId, setColorId] = useState("");
  const [image, setImage] = useState("");
  const [order, setOrder] = useState(0);
  const [categories, setCategories] = useState([]);
  const [colors, setColors] = useState([]);

  useEffect(() => {
    fetchCategories();
    fetchColors();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch("/api/categories");
    if (response.ok) {
      const data = await response.json();
      setCategories(data);
    }
  };

  const fetchColors = async () => {
    const response = await fetch("/api/colors");
    if (response.ok) {
      const data = await response.json();
      setColors(data);
    }
  };

  // Handle image upload
  const handleImgChange = (urls) => {
    if (Array.isArray(urls) && urls.length > 0) {
      setImage(urls[0]);
    } else if (typeof urls === 'string') {
      setImage(urls);
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload an image");
      return;
    }

    if (!categoryId) {
      alert("Please select a category");
      return;
    }

    if (!colorId) {
      alert("Please select a color");
      return;
    }

    const payload = {
      title,
      categoryId,
      colorId,
      image,
      order: parseInt(order) || 0,
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      
      if (res.ok) {
        alert("Product added successfully!");
        window.location.href = "/dashboard/products-squadlink";
      } else {
        alert(`Failed to add Product: ${data.error || data.details || 'Unknown error'}`);
        console.error('Error response:', data);
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      alert(`Error submitting form: ${err.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Add New Product</h1>

      {/* Title */}
      <label className="block text-lg font-bold mb-2">Title</label>
      <input
        type="text"
        placeholder="Product title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 mb-4"
        required
      />

      {/* Category */}
      <label className="block text-lg font-bold mb-2">Category</label>
      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="w-full border p-2 mb-4"
        required
      >
        <option value="">Select a category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.title}
          </option>
        ))}
      </select>

      {/* Color */}
      <label className="block text-lg font-bold mb-2">Color</label>
      <select
        value={colorId}
        onChange={(e) => setColorId(e.target.value)}
        className="w-full border p-2 mb-4"
        required
      >
        <option value="">Select a color</option>
        {colors.map((color) => (
          <option key={color.id} value={color.id}>
            {color.name} ({color.hexCode})
          </option>
        ))}
      </select>

      {/* Upload Image */}
      <label className="block text-lg font-bold mb-2">Image</label>
      <Upload onFilesUpload={handleImgChange} />
      {image && (
        <div className="mt-2">
          <img
            src={image}
            alt="Uploaded"
            className="w-32 h-32 object-cover border rounded"
          />
        </div>
      )}
      <p className="text-sm text-gray-500 mb-4">Upload product image</p>

      {/* Order */}
      <label className="block text-lg font-bold mb-2">Order</label>
      <input
        type="number"
        placeholder="0"
        value={order}
        onChange={(e) => setOrder(e.target.value)}
        className="w-full border p-2 mb-4"
        min="0"
      />
      <p className="text-sm text-gray-500 mb-4">
        The position of this product within its category (lower numbers appear first). Default is 0.
      </p>

      {/* Submit */}
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Save Product
      </button>
    </form>
  );
}

